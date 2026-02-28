import { useQuery } from "@tanstack/react-query";
import { Package, ShoppingCart, AlertTriangle } from "lucide-react";
import inventoryService from "@/api/services/inventoryService";
import productService from "@/api/services/productService";
import useCompanyStore from "@/store/companyStore";
import { DashboardCard } from "@/components/inventory";
import { LineLoading } from "@/components/loading";
import { Chart } from "@/components/chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/card";

export default function InventoryDashboard() {
	const { activeCompany } = useCompanyStore();

	const { data: dashboard, isLoading } = useQuery({
		queryKey: ["dashboard", activeCompany?.id],
		queryFn: () => {
			if (!activeCompany?.id) throw new Error("No company selected");
			return inventoryService.getDashboard(activeCompany.id);
		},
		enabled: !!activeCompany?.id,
		staleTime: 1000 * 60 * 2, // 2 minutos
	});

	const { data: products = [] } = useQuery({
		queryKey: ["dashboardProducts", activeCompany?.id],
		queryFn: () => {
			if (!activeCompany?.id) throw new Error("No company selected");
			return productService.getProductsByCompany(activeCompany.id);
		},
		enabled: !!activeCompany?.id,
	});

	const { data: stocks = [] } = useQuery({
		queryKey: ["dashboardStocks", activeCompany?.id, products.length],
		queryFn: async () => {
			if (!activeCompany?.id || products.length === 0) return [];
			// Obtener stock de cada producto
			const stockPromises = products.map((product) =>
				inventoryService
					.getProductStock(activeCompany.id, product.id)
					.then((stock: any) => {
						// Si devuelve un array, tomar el primer elemento
						if (Array.isArray(stock)) {
							return stock[0];
						}
						return stock;
					})
					.catch(() => null),
			);
			const results = await Promise.all(stockPromises);
			// Tomar solo los top 10 productos por cantidad de stock
			return results
				.filter((s) => s !== null)
				.sort((a: any, b: any) => (b?.quantity || 0) - (a?.quantity || 0))
				.slice(0, 10);
		},
		enabled: !!activeCompany?.id && products.length > 0,
	});

	if (!activeCompany) {
		return (
			<div className="flex flex-col items-center justify-center h-96">
				<ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
				<h2 className="text-2xl font-bold mb-2">Por favor selecciona una empresa</h2>
				<p className="text-muted-foreground text-center max-w-md">
					Elige una empresa del selector en la barra de navegación para ver su inventario
				</p>
			</div>
		);
	}

	if (isLoading) {
		return <LineLoading />;
	}

	if (!dashboard) {
		return (
			<div className="text-center py-16">
				<p className="text-muted-foreground">No hay datos disponibles</p>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold tracking-tight mb-2">Inventario</h1>
				<p className="text-muted-foreground">Resumen del estado del inventario de {activeCompany.name}</p>
			</div>

			{/* KPIs */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<DashboardCard
					title="Productos"
					value={dashboard.totalProducts}
					icon={Package}
					description="Productos activos en el sistema"
					variant="default"
				/>

				<DashboardCard
					title="Stock Total"
					value={dashboard.totalStock.toLocaleString()}
					icon={ShoppingCart}
					description="Unidades disponibles"
					variant="success"
				/>

				<DashboardCard
					title="Alertas Stock Bajo"
					value={dashboard.lowStockAlerts}
					icon={AlertTriangle}
					description="Productos bajo mínimo"
					variant={dashboard.lowStockAlerts > 0 ? "alert" : "default"}
				/>
			</div>

			{/* Charts Section */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Bar Chart - Stock by Product */}
				<Card>
					<CardHeader>
						<CardTitle>Stock por Producto</CardTitle>
						<CardDescription>Top 10 productos con mayor stock</CardDescription>
					</CardHeader>
					<CardContent>
						{stocks && stocks.length > 0 ? (
							<Chart
								type="bar"
								series={[
									{
										name: "Cantidad",
										data: stocks.map((s: any) => s.quantity || 0),
									},
								]}
								options={{
									chart: { type: "bar" },
									xaxis: {
										categories: stocks.map((s: any) => s.productName || ""),
										labels: { style: { fontSize: "12px" } },
									},
									plotOptions: {
										bar: {
											horizontal: true,
											columnWidth: "65%",
										},
									},
									dataLabels: {
										enabled: true,
									},
								}}
								height={350}
							/>
						) : (
							<div className="text-center py-12 text-muted-foreground">Cargando datos de productos...</div>
						)}
					</CardContent>
				</Card>

				{/* Bar Chart - Stock Overview */}
				<Card>
					<CardHeader>
						<CardTitle>Resumen de Stock</CardTitle>
						<CardDescription>Stock total vs Productos activos</CardDescription>
					</CardHeader>
					<CardContent>
						<Chart
							type="bar"
							series={[
								{
									name: "Stock Total",
									data: [dashboard.totalStock],
								},
								{
									name: "Productos Activos",
									data: [dashboard.totalProducts],
								},
							]}
							options={{
								chart: { type: "bar" },
								xaxis: {
									categories: [activeCompany.name],
								},
								plotOptions: {
									bar: {
										horizontal: false,
										columnWidth: "55%",
									},
								},
								dataLabels: {
									enabled: true,
								},
							}}
							height={350}
						/>
					</CardContent>
				</Card>
			</div>

			{/* Last Updated */}
			<div className="bg-muted/30 border border-border rounded-lg p-4 text-sm text-muted-foreground">
				Última actualización: {new Date(dashboard.lastUpdated).toLocaleString("es-ES")}
			</div>

			{/* Quick Navigation */}
			<div className="grid grid-cols-2 md:grid-cols-5 gap-3">
				<a
					href="/dashboard/products"
					className="p-4 border rounded-lg hover:bg-muted transition text-center no-underline"
				>
					<div className="font-medium text-sm">Ver Productos</div>
				</a>
				<a
					href="/dashboard/stock/product"
					className="p-4 border rounded-lg hover:bg-muted transition text-center no-underline"
				>
					<div className="font-medium text-sm">Stock por Producto</div>
				</a>
				<a
					href="/dashboard/stock/warehouse"
					className="p-4 border rounded-lg hover:bg-muted transition text-center no-underline"
				>
					<div className="font-medium text-sm">Stock por Almacén</div>
				</a>
				<a
					href="/dashboard/kardex"
					className="p-4 border rounded-lg hover:bg-muted transition text-center no-underline"
				>
					<div className="font-medium text-sm">Kardex</div>
				</a>
				<a
					href="/dashboard/adjustments"
					className="p-4 border rounded-lg hover:bg-muted transition text-center no-underline"
				>
					<div className="font-medium text-sm">Ajustar Stock</div>
				</a>
			</div>
		</div>
	);
}
