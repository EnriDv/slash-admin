import { useQuery } from "@tanstack/react-query";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/ui/table";
import { Badge } from "@/ui/badge";
import { Input } from "@/ui/input";
import productService from "@/api/services/productService";
import useCompanyStore from "@/store/companyStore";
import { LineLoading } from "@/components/loading";
import { useState, useMemo } from "react";

export default function InventoryProducts() {
	const { activeCompany } = useCompanyStore();
	const [search, setSearch] = useState("");

	const { data: products = [], isLoading } = useQuery({
		queryKey: ["products", activeCompany?.id],
		queryFn: () => {
			if (!activeCompany?.id) throw new Error("No company selected");
			return productService.getProductsByCompany(activeCompany.id);
		},
		enabled: !!activeCompany?.id,
		staleTime: 1000 * 60 * 5, // 5 minutos
	});

	const filteredProducts = useMemo(() => {
		if (!search) return products;
		return products.filter(
			(p) =>
				p.name.toLowerCase().includes(search.toLowerCase()) ||
				p.code.toLowerCase().includes(search.toLowerCase()) ||
				p.category.toLowerCase().includes(search.toLowerCase()),
		);
	}, [products, search]);

	if (!activeCompany) {
		return (
			<div className="text-center py-16">
				<p className="text-muted-foreground">Por favor selecciona una empresa</p>
			</div>
		);
	}

	if (isLoading) {
		return <LineLoading />;
	}

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold tracking-tight mb-2">Catálogo de Productos</h1>
				<p className="text-muted-foreground">Productos disponibles en {activeCompany.name}</p>
			</div>

			<div className="flex gap-4">
				<Input
					placeholder="Buscar por código, nombre o categoría..."
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className="max-w-sm"
				/>
				<div className="text-sm text-muted-foreground self-center">{filteredProducts.length} productos</div>
			</div>

			<div className="border rounded-lg overflow-hidden">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="w-[120px]">Código</TableHead>
							<TableHead>Nombre</TableHead>
							<TableHead className="w-[120px]">Categoría</TableHead>
							<TableHead className="w-[100px]">Unidad</TableHead>
							<TableHead className="w-[80px]">Estado</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{filteredProducts.length === 0 ? (
							<TableRow>
								<TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
									No se encontraron productos
								</TableCell>
							</TableRow>
						) : (
							filteredProducts.map((product) => (
								<TableRow key={product.id} className="hover:bg-muted/50">
									<TableCell className="font-mono text-sm">{product.code}</TableCell>
									<TableCell className="font-medium">{product.name}</TableCell>
									<TableCell className="text-sm text-muted-foreground">{product.category}</TableCell>
									<TableCell className="text-sm">{product.unit}</TableCell>
									<TableCell>
										<Badge variant={product.status === "active" ? "default" : "secondary"}>
											{product.status === "active" ? "Activo" : "Inactivo"}
										</Badge>
									</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}
