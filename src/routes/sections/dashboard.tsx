import { Suspense, lazy } from "react";
import { Outlet } from "react-router";
import type { RouteObject } from "react-router";
import { LineLoading } from "@/components/loading";
import DashboardLayout from "@/layouts/dashboard";

// Inventory Pages
const InventoryDashboard = lazy(() => import("@/pages/inventory/dashboard"));
const InventoryProducts = lazy(() => import("@/pages/inventory/products"));
const InventoryStockByProduct = lazy(() => import("@/pages/inventory/stock/by-product"));
const InventoryStockByWarehouse = lazy(() => import("@/pages/inventory/stock/by-warehouse"));
const InventoryAdjustments = lazy(() => import("@/pages/inventory/adjustments"));
const InventoryKardex = lazy(() => import("@/pages/inventory/kardex"));

export const dashboardRoutes: RouteObject[] = [
	{
		path: "dashboard",
		element: (
			<DashboardLayout>
				<Suspense fallback={<LineLoading />}>
					<Outlet />
				</Suspense>
			</DashboardLayout>
		),
		children: [
			{ path: "", element: <InventoryDashboard /> },
			{ path: "products", element: <InventoryProducts /> },
			{ path: "stock/product", element: <InventoryStockByProduct /> },
			{ path: "stock/warehouse", element: <InventoryStockByWarehouse /> },
			{ path: "adjustments", element: <InventoryAdjustments /> },
			{ path: "kardex", element: <InventoryKardex /> },
		],
	},
];
