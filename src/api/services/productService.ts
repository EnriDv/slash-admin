import apiClient from "@/api/apiClient";
import type { Product } from "#/entity";

export const productService = {
	/**
	 * Obtener todos los productos de una empresa
	 */
	getProductsByCompany: async (companyId: string): Promise<Product[]> => {
		return apiClient.get<Product[]>({
			url: `/api/Product/company/${companyId}`,
		});
	},

	/**
	 * Buscar productos por nombre o código
	 */
	searchProducts: async (companyId: string, query: string): Promise<Product[]> => {
		return apiClient.get<Product[]>({
			url: `/api/Product/company/${companyId}/search`,
			params: { q: query },
		});
	},

	/**
	 * Importar productos (bulk)
	 */
	importProducts: async (companyId: string, file: File) => {
		const formData = new FormData();
		formData.append("file", file);

		return apiClient.post({
			url: `/api/Product/company/${companyId}/import`,
			data: formData,
			headers: {
				"Content-Type": "multipart/form-data",
			},
		});
	},
};

export default productService;
