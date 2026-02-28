import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Company } from "#/entity";
import { StorageEnum } from "#/enum";

interface CompanyStore {
	activeCompany: Company | null;
	companies: Company[];
	actions: {
		setActiveCompany: (company: Company | null) => void;
		setCompanies: (companies: Company[]) => void;
		clearActiveCompany: () => void;
	};
}

const useCompanyStore = create<CompanyStore>()(
	persist(
		(set) => ({
			activeCompany: null,
			companies: [],
			actions: {
				setActiveCompany: (activeCompany) => {
					set({ activeCompany });
				},
				setCompanies: (companies) => {
					set({ companies });
				},
				clearActiveCompany: () => {
					set({ activeCompany: null });
				},
			},
		}),
		{
			name: StorageEnum.Company || "companyStore",
			storage: createJSONStorage(() => localStorage),
			partialize: (state) => ({
				activeCompany: state.activeCompany,
				companies: state.companies,
			}),
		},
	),
);

export default useCompanyStore;
