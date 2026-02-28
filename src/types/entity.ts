import type { NavItemDataProps } from "@/components/nav/types";
import type { BasicStatus, PermissionType } from "./enum";

export interface UserToken {
	accessToken?: string;
	refreshToken?: string;
}

export interface UserInfo {
	id: string;
	email: string;
	username: string;
	password?: string;
	avatar?: string;
	roles?: Role[];
	status?: BasicStatus;
	permissions?: Permission[];
	menu?: MenuTree[];
}

export interface Permission_Old {
	id: string;
	parentId: string;
	name: string;
	label: string;
	type: PermissionType;
	route: string;
	status?: BasicStatus;
	order?: number;
	icon?: string;
	component?: string;
	hide?: boolean;
	hideTab?: boolean;
	frameSrc?: URL;
	newFeature?: boolean;
	children?: Permission_Old[];
}

export interface Role_Old {
	id: string;
	name: string;
	code: string;
	status: BasicStatus;
	order?: number;
	desc?: string;
	permission?: Permission_Old[];
}

export interface CommonOptions {
	status?: BasicStatus;
	desc?: string;
	createdAt?: string;
	updatedAt?: string;
}
export interface User extends CommonOptions {
	id: string; // uuid
	username: string;
	password: string;
	email: string;
	phone?: string;
	avatar?: string;
}

export interface Role extends CommonOptions {
	id: string; // uuid
	name: string;
	code: string;
}

export interface Permission extends CommonOptions {
	id: string; // uuid
	name: string;
	code: string; // resource:action  example: "user-management:read"
}

export interface Menu extends CommonOptions, MenuMetaInfo {
	id: string; // uuid
	parentId: string;
	name: string;
	code: string;
	order?: number;
	type: PermissionType;
}

export type MenuMetaInfo = Partial<
	Pick<NavItemDataProps, "path" | "icon" | "caption" | "info" | "disabled" | "auth" | "hidden">
> & {
	externalLink?: URL;
	component?: string;
};

export type MenuTree = Menu & {
	children?: MenuTree[];
};
// ============ Inventory Entities ============

export interface Company {
	id: string;
	name: string;
	code: string;
	status: "active" | "inactive";
	createdAt?: string;
	updatedAt?: string;
}

export interface Warehouse {
	id: string;
	companyId: string;
	name: string;
	code: string;
	status?: "active" | "inactive";
	createdAt?: string;
}

export interface Product {
	id: string;
	code: string;
	name: string;
	category: string;
	unit: string;
	status: "active" | "inactive";
	createdAt?: string;
}

export interface Stock {
	id?: string;
	productId: string;
	warehouseId?: string;
	quantity: number;
	lastUpdated: string;
	product?: Product;
	warehouse?: Warehouse;
}

export interface StockAdjustmentRequest {
	productId: string;
	warehouseId?: string;
	quantity: number;
	reason: string;
	date?: string;
}

export interface StockAdjustmentResponse extends StockAdjustmentRequest {
	id: string;
	companyId: string;
	createdAt: string;
}

export interface KardexEntry {
	id: string;
	productId: string;
	type: "entrada" | "salida" | "ajuste";
	quantity: number;
	reason: string;
	date: string;
	warehouseId?: string;
	warehouse?: string;
	createdAt?: string;
}

export interface InventoryDashboard {
	totalProducts: number;
	totalStock: number;
	lowStockAlerts: number;
	lastUpdated: string;
	productsByCategory?: Record<string, number>;
}
