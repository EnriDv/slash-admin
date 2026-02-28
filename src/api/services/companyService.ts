import apiClient from "@/api/apiClient";
import { GLOBAL_CONFIG } from "@/global-config";
import type { Company } from "#/entity";

export const companyService = {
	/**
	 * Obtener todas las empresas disponibles
	 */
	getAllCompanies: async (): Promise<Company[]> => {
		try {
			const endpoint = "/api/Company";
			const fullUrl = `${GLOBAL_CONFIG.apiBaseUrl}${endpoint}`;
			console.log(`🔵 GET Request to: ${fullUrl}`);
			const result = await apiClient.get<Company[]>({
				url: endpoint,
			});
			console.log("✅ Companies response:", result);
			return result || [];
		} catch (error) {
			const endpoint = "/api/Company";
			const fullUrl = `${GLOBAL_CONFIG.apiBaseUrl}${endpoint}`;
			console.error(`❌ Error fetching companies from ${fullUrl}:`, error);
			throw error;
		}
	},

	/**
	 * Obtener una empresa específica por ID
	 */
	getCompanyById: async (id: string): Promise<Company> => {
		try {
			const endpoint = `/api/Company/${id}`;
			const fullUrl = `${GLOBAL_CONFIG.apiBaseUrl}${endpoint}`;
			console.log(`🔵 GET Request to: ${fullUrl}`);
			const result = await apiClient.get<Company>({
				url: endpoint,
			});
			console.log("✅ Company response:", result);
			return result;
		} catch (error) {
			const endpoint = `/api/Company/${id}`;
			const fullUrl = `${GLOBAL_CONFIG.apiBaseUrl}${endpoint}`;
			console.error(`❌ Error fetching company from ${fullUrl}:`, error);
			throw error;
		}
	},
};

export default companyService;
