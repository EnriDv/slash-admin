import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import productService from "@/api/services/productService";
import inventoryService from "@/api/services/inventoryService";
import useCompanyStore from "@/store/companyStore";
import { KardexTable } from "@/components/inventory";
import { LineLoading } from "@/components/loading";
import type { KardexEntry } from "#/entity";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/ui/select";
import { Button } from "@/ui/button";
import { RefreshCw } from "lucide-react";

export default function InventoryKardex() {
	const { activeCompany } = useCompanyStore();
	const [selectedProductId, setSelectedProductId] = useState<string>("");

	const { data: products = [], isLoading: loadingProducts } = useQuery({
		queryKey: ["products", activeCompany?.id],
		queryFn: () => {
			if (!activeCompany?.id) throw new Error("No company selected");
			return productService.getProductsByCompany(activeCompany.id);
		},
		enabled: !!activeCompany?.id,
	});

	// Auto-select first product when products load
	useEffect(() => {
		if (products.length > 0 && !selectedProductId) {
			setSelectedProductId("todos");
		}
	}, [products, selectedProductId]);

	const {
		data: kardex = [],
		isLoading: loadingKardex,
		refetch,
	} = useQuery({
		queryKey: ["kardex", selectedProductId, products.length],
		queryFn: async (): Promise<(KardexEntry & { productName?: string; productCode?: string })[]> => {
			if (selectedProductId === "todos") {
				// Obtener kardex de todos los productos y combinarlos
				const kardexPromises = products.map((product) =>
					inventoryService
						.getKardex(product.id)
						.then((result) => {
							const items = Array.isArray(result) ? result : [];
							// Añadir nombre del producto a cada movimiento
							return items.map((item: any) => ({
								...item,
								productName: product.name,
								productCode: product.code,
							}));
						})
						.catch(() => []),
				);
				const allKardex = await Promise.all(kardexPromises);
				const combined = allKardex.flat();
				console.log("Total movimientos de todos:", combined.length, combined);
				// Ordenar por fecha descendente
				return combined.sort((a: any, b: any) => {
					const dateA = new Date(a.createdAt || a.date).getTime();
					const dateB = new Date(b.createdAt || b.date).getTime();
					return dateB - dateA;
				});
			}
			const result = await inventoryService.getKardex(selectedProductId);
			return Array.isArray(result) ? result : [];
		},
		enabled: !!selectedProductId && products.length > 0,
		staleTime: 1000 * 60 * 2,
	});

	if (!activeCompany) {
		return (
			<div className="text-center py-16">
				<p className="text-muted-foreground">Por favor selecciona una empresa</p>
			</div>
		);
	}

	if (loadingProducts) {
		return <LineLoading />;
	}

	return (
		<div className="space-y-6">
			<div className="flex justify-between items-start">
				<div>
					<h1 className="text-3xl font-bold tracking-tight mb-2">Kardex</h1>
					<p className="text-muted-foreground">Historial completo de movimientos y cambios de stock</p>
				</div>
				{selectedProductId && (
					<Button onClick={() => refetch()} variant="outline" size="sm" className="gap-2">
						<RefreshCw className="w-4 h-4" />
						Actualizar
					</Button>
				)}
			</div>

			<div className="bg-muted/30 border border-border rounded-lg p-4">
				<label htmlFor="product-select" className="text-sm font-medium">
					Seleccionar Producto:
				</label>
				<Select value={selectedProductId} onValueChange={setSelectedProductId}>
					<SelectTrigger id="product-select" className="w-full md:w-[400px] mt-2">
						<SelectValue placeholder="Busca un producto..." />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="todos">
							<span className="font-semibold">📋 Todos los movimientos</span>
						</SelectItem>
						{products.map((product) => (
							<SelectItem key={product.id} value={product.id}>
								{product.code} - {product.name}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			{selectedProductId ? (
				loadingKardex ? (
					<LineLoading />
				) : kardex.length > 0 ? (
					<>
						<KardexTable data={kardex} isLoading={loadingKardex} />
						<div className="text-xs text-muted-foreground">Mostrando {kardex.length} movimientos</div>
					</>
				) : (
					<div className="text-center py-16">
						<p className="text-muted-foreground">No hay movimientos registrados para este producto</p>
					</div>
				)
			) : (
				<div className="text-center py-16">
					<p className="text-muted-foreground">Cargando productos...</p>
				</div>
			)}
		</div>
	);
}
