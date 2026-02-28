import { useQuery } from "@tanstack/react-query";
import warehouseService from "@/api/services/warehouseService";
import inventoryService from "@/api/services/inventoryService";
import useCompanyStore from "@/store/companyStore";
import useWarehouseStore from "@/store/warehouseStore";
import { StockTable } from "@/components/inventory";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/ui/select";
import { Button } from "@/ui/button";
import { RefreshCw } from "lucide-react";

export default function InventoryStockByWarehouse() {
	const { activeCompany } = useCompanyStore();
	const { activeWarehouse, actions } = useWarehouseStore();

	const { data: warehouses = [] } = useQuery({
		queryKey: ["warehouses", activeCompany?.id],
		queryFn: () => {
			if (!activeCompany?.id) throw new Error("No company selected");
			return warehouseService.getWarehousesByCompany(activeCompany.id);
		},
		enabled: !!activeCompany?.id,
	});

	const {
		data: stocks = [],
		isLoading,
		refetch,
	} = useQuery({
		queryKey: ["stocks", activeCompany?.id, activeWarehouse?.id],
		queryFn: () => {
			if (!activeCompany?.id || !activeWarehouse?.id) throw new Error("Invalid parameters");
			return inventoryService.getStockByWarehouse(activeCompany.id, activeWarehouse.id);
		},
		enabled: !!activeCompany?.id && !!activeWarehouse?.id,
		staleTime: 1000 * 60 * 2,
	});

	if (!activeCompany) {
		return (
			<div className="text-center py-16">
				<p className="text-muted-foreground">Por favor selecciona una empresa</p>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<div className="flex justify-between items-start">
				<div>
					<h1 className="text-3xl font-bold tracking-tight mb-2">Stock por Almacén</h1>
					<p className="text-muted-foreground">Ubicación física del inventario</p>
				</div>
				<Button onClick={() => refetch()} variant="outline" size="sm" className="gap-2">
					<RefreshCw className="w-4 h-4" />
					Actualizar
				</Button>
			</div>

			<div className="bg-muted/30 border border-border rounded-lg p-4">
				<label htmlFor="warehouse-select" className="text-sm font-medium">
					Seleccionar Almacén:
				</label>
				<Select
					value={activeWarehouse?.id || ""}
					onValueChange={(id) => {
						const warehouse = warehouses.find((w) => w.id === id);
						if (warehouse) {
							actions.setActiveWarehouse(warehouse);
						}
					}}
				>
					<SelectTrigger id="warehouse-select" className="w-[300px] mt-2">
						<SelectValue placeholder="Seleccionar almacén..." />
					</SelectTrigger>
					<SelectContent>
						{warehouses.map((warehouse) => (
							<SelectItem key={warehouse.id} value={warehouse.id}>
								{warehouse.name}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			{activeWarehouse ? (
				<StockTable data={stocks} isLoading={isLoading} showWarehouse={false} />
			) : (
				<div className="text-center py-16">
					<p className="text-muted-foreground">Por favor selecciona un almacén</p>
				</div>
			)}
		</div>
	);
}
