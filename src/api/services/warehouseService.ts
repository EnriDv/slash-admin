import apiClient from "@/api/apiClient";
import type { Warehouse } from "#/entity";

export const warehouseService = {
	/**
	 * Obtener todos los almacenes de una empresa
	 */
	getWarehousesByCompany: async (companyId: string): Promise<Warehouse[]> => {
		return apiClient.get<Warehouse[]>({
			url: `/api/Warehouse/company/${companyId}`,
		});
	},

	/**
	 * Obtener un almacén específico por ID
	 */
	getWarehouseById: async (id: string): Promise<Warehouse> => {
		return apiClient.get<Warehouse>({
			url: `/api/Warehouse/${id}`,
		});
	},
};

export default warehouseService;
