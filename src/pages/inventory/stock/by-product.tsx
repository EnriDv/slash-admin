import { useQuery } from "@tanstack/react-query";
import productService from "@/api/services/productService";
import inventoryService from "@/api/services/inventoryService";
import useCompanyStore from "@/store/companyStore";
import { StockTable } from "@/components/inventory";
import { LineLoading } from "@/components/loading";
import { Button } from "@/ui/button";
import { RefreshCw } from "lucide-react";

export default function InventoryStockByProduct() {
	const { activeCompany } = useCompanyStore();

	const { data: products = [] } = useQuery({
		queryKey: ["products", activeCompany?.id],
		queryFn: () => {
			if (!activeCompany?.id) throw new Error("No company selected");
			return productService.getProductsByCompany(activeCompany.id);
		},
		enabled: !!activeCompany?.id,
	});

	const {
		data: stocks = [],
		isLoading,
		refetch,
	} = useQuery({
		queryKey: ["stocks", activeCompany?.id],
		queryFn: async () => {
			if (!activeCompany?.id) throw new Error("No company selected");
			// Obtener stock de cada producto
			const stockPromises = products.map((product) =>
				inventoryService
					.getProductStock(activeCompany.id, product.id)
					.then((stock) => {
						// Si devuelve un array, mapear cada elemento
						if (Array.isArray(stock)) {
							return stock.map((s) => ({ ...s, product }));
						}
						// Si devuelve un objeto, devolverlo con el product
						return { ...stock, product };
					})
					.catch(() => null),
			);
			const results = await Promise.all(stockPromises);
			// Aplanar el array de arrays
			return results.filter((s) => s !== null).flat();
		},
		enabled: !!activeCompany?.id && products.length > 0,
		staleTime: 1000 * 60 * 2, // 2 minutos
	});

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
			<div className="flex justify-between items-start">
				<div>
					<h1 className="text-3xl font-bold tracking-tight mb-2">Stock por Producto</h1>
					<p className="text-muted-foreground">Stock actual de productos en {activeCompany.name}</p>
				</div>
				<Button onClick={() => refetch()} variant="outline" size="sm" className="gap-2">
					<RefreshCw className="w-4 h-4" />
					Actualizar
				</Button>
			</div>

			<StockTable data={stocks} isLoading={isLoading} showWarehouse={true} />
		</div>
	);
}
