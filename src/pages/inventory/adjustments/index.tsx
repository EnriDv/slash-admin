import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import productService from "@/api/services/productService";

import type { StockAdjustmentRequest } from "#/entity";
import warehouseService from "@/api/services/warehouseService";
import inventoryService from "@/api/services/inventoryService";
import useCompanyStore from "@/store/companyStore";
import { AdjustmentForm } from "@/components/inventory";
import { LineLoading } from "@/components/loading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/card";
import { Alert, AlertDescription } from "@/ui/alert";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function InventoryAdjustments() {
	const { activeCompany } = useCompanyStore();
	const [lastAdjustment, setLastAdjustment] = useState<string | null>(null);

	const { data: products = [], isLoading: loadingProducts } = useQuery({
		queryKey: ["products", activeCompany?.id],
		queryFn: () => {
			if (!activeCompany?.id) throw new Error("No company selected");
			return productService.getProductsByCompany(activeCompany.id);
		},
		enabled: !!activeCompany?.id,
	});

	const { data: warehouses = [], isLoading: loadingWarehouses } = useQuery({
		queryKey: ["warehouses", activeCompany?.id],
		queryFn: () => {
			if (!activeCompany?.id) throw new Error("No company selected");
			return warehouseService.getWarehousesByCompany(activeCompany.id);
		},
		enabled: !!activeCompany?.id,
	});

	const adjustmentMutation = useMutation({
		mutationFn: async (data: StockAdjustmentRequest) => {
			if (!activeCompany?.id) throw new Error("No company selected");
			return inventoryService.adjustStock(activeCompany.id, data);
		},
		onSuccess: () => {
			setLastAdjustment(new Date().toISOString());
			toast.success("Ajuste registrado exitosamente", {
				description: "El movimiento ha sido registrado en el kardex",
			});
			// Aquí podrías invalidar queries si quisieras
		},
		onError: (error) => {
			toast.error("Error al registrar ajuste", {
				description: error instanceof Error ? error.message : "Intenta de nuevo",
			});
		},
	});

	const isLoading = loadingProducts || loadingWarehouses;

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
		<div className="space-y-6 max-w-4xl">
			<div>
				<h1 className="text-3xl font-bold tracking-tight mb-2">Ajustes de Stock</h1>
				<p className="text-muted-foreground">Registra ajustes, correcciones y movimientos manuales</p>
			</div>

			{lastAdjustment && (
				<Alert className="border-green-200 bg-green-50">
					<CheckCircle2 className="h-4 w-4 text-green-600" />
					<AlertDescription className="text-green-800">
						Ajuste registrado exitosamente a las {new Date(lastAdjustment).toLocaleTimeString()}
					</AlertDescription>
				</Alert>
			)}

			<Card>
				<CardHeader>
					<CardTitle>Nuevo Ajuste</CardTitle>
					<CardDescription>
						Registra un ajuste de stock para cualquier motivo (conteo, merma, error, etc)
					</CardDescription>
				</CardHeader>
				<CardContent>
					<AdjustmentForm
						products={products}
						warehouses={warehouses}
						onSubmit={(data) => adjustmentMutation.mutateAsync(data as StockAdjustmentRequest)}
						isLoading={adjustmentMutation.isPending}
					/>
				</CardContent>
			</Card>

			<div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
				<h3 className="font-medium text-blue-900 mb-2">Notas importantes:</h3>
				<ul className="list-disc list-inside space-y-1 text-blue-800">
					<li>Cada ajuste genera un movimiento en el kardex (historial)</li>
					<li>Los motivos te ayudan a analizar patrones de pérdida</li>
					<li>Los ajustes son inmediatos y no requieren aprobación</li>
					<li>Revisa el kardex para auditar los cambios</li>
				</ul>
			</div>
		</div>
	);
}
