import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Warehouse } from "#/entity";
import { StorageEnum } from "#/enum";

interface WarehouseStore {
	activeWarehouse: Warehouse | null;
	warehouses: Warehouse[];
	actions: {
		setActiveWarehouse: (warehouse: Warehouse | null) => void;
		setWarehouses: (warehouses: Warehouse[]) => void;
		clearActiveWarehouse: () => void;
	};
}

const useWarehouseStore = create<WarehouseStore>()(
	persist(
		(set) => ({
			activeWarehouse: null,
			warehouses: [],
			actions: {
				setActiveWarehouse: (activeWarehouse) => {
					set({ activeWarehouse });
				},
				setWarehouses: (warehouses) => {
					set({ warehouses });
				},
				clearActiveWarehouse: () => {
					set({ activeWarehouse: null });
				},
			},
		}),
		{
			name: StorageEnum.Warehouse || "warehouseStore",
			storage: createJSONStorage(() => localStorage),
			partialize: (state) => ({
				activeWarehouse: state.activeWarehouse,
				warehouses: state.warehouses,
			}),
		},
	),
);

export default useWarehouseStore;
