import apiClient from "@/api/apiClient";
import type { InventoryDashboard, Stock, StockAdjustmentRequest, StockAdjustmentResponse } from "#/entity";

export const inventoryService = {
	/**
	 * Obtener dashboard de inventario para una empresa
	 */
	getDashboard: async (companyId: string): Promise<InventoryDashboard> => {
		return apiClient.get<InventoryDashboard>({
			url: `/api/Inventory/company/${companyId}/dashboard`,
		});
	},

	/**
	 * Obtener stock por almacén para una empresa
	 */
	getStockByWarehouse: async (companyId: string, warehouseId: string): Promise<Stock[]> => {
		return apiClient.get<Stock[]>({
			url: `/api/Inventory/company/${companyId}/warehouse/${warehouseId}/stock`,
		});
	},

	/**
	 * Obtener stock actual de un producto específico
	 */
	getProductStock: async (companyId: string, productId: string): Promise<Stock> => {
		return apiClient.get<Stock>({
			url: `/api/Inventory/company/${companyId}/product/${productId}/stock`,
		});
	},

	/**
	 * Registrar un ajuste de stock
	 */
	adjustStock: async (companyId: string, data: StockAdjustmentRequest): Promise<StockAdjustmentResponse> => {
		return apiClient.post<StockAdjustmentResponse>({
			url: `/api/Inventory/company/${companyId}/adjust`,
			data,
		});
	},

	/**
	 * Obtener kardex (historial de movimientos) de un producto
	 */
	getKardex: async (productId: string) => {
		return apiClient.get({
			url: `/api/Inventory/product/${productId}/kardex`,
		});
	},
};

export default inventoryService;
