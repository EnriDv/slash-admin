import { Card, CardContent, CardHeader, CardTitle } from "@/ui/card";
import type { LucideIcon } from "lucide-react";

interface DashboardCardProps {
	title: string;
	value: string | number;
	icon: LucideIcon;
	description?: string;
	trend?: {
		value: number;
		direction: "up" | "down";
	};
	variant?: "default" | "alert" | "success";
}

const variantStyles = {
	default: "border-l-4 border-l-blue-500",
	alert: "border-l-4 border-l-red-500",
	success: "border-l-4 border-l-green-500",
};

export function DashboardCard({
	title,
	value,
	icon: Icon,
	description,
	trend,
	variant = "default",
}: DashboardCardProps) {
	return (
		<Card className={variantStyles[variant]}>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium">{title}</CardTitle>
				<Icon className="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold">{value}</div>
				{description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
				{trend && (
					<p className={`text-xs mt-2 ${trend.direction === "up" ? "text-green-600" : "text-red-600"}`}>
						{trend.direction === "up" ? "↑" : "↓"} {trend.value}%
					</p>
				)}
			</CardContent>
		</Card>
	);
}

export default DashboardCard;
