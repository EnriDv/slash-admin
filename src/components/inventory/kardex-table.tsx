import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/ui/table";
import { Input } from "@/ui/input";
import { useState, useMemo } from "react";
import type { KardexEntry } from "#/entity";
import { Badge } from "@/ui/badge";
import { fNumber } from "@/utils/format-number";

interface KardexTableProps {
	data: (KardexEntry & { productName?: string; productCode?: string })[];
	isLoading?: boolean;
}

const typeLabels = {
	entrada: { label: "Entrada", variant: "default" as const },
	salida: { label: "Salida", variant: "destructive" as const },
	ajuste: { label: "Ajuste", variant: "secondary" as const },
	"entrada / compra": { label: "Entrada / Compra", variant: "default" as const },
	"salida / venta": { label: "Salida / Venta", variant: "destructive" as const },
	"salida / traspaso": { label: "Salida / Traspaso", variant: "secondary" as const },
	traslado: { label: "Traslado", variant: "secondary" as const },
};

export function KardexTable({ data, isLoading }: KardexTableProps) {
	const [search, setSearch] = useState("");

	const filteredData = useMemo(() => {
		if (!search || !data) return data || [];
		return data.filter(
			(item) =>
				((item as any).notes?.toLowerCase() || item.reason?.toLowerCase() || "").includes(search.toLowerCase()) ||
				((item as any).warehouseName?.toLowerCase() || item.warehouse?.toLowerCase() || "").includes(
					search.toLowerCase(),
				) ||
				((item as any).movementType?.toLowerCase() || item.type?.toLowerCase() || "").includes(search.toLowerCase()),
		);
	}, [data, search]);

	if (isLoading) {
		return <div className="text-center py-8">Cargando histórico...</div>;
	}

	return (
		<div className="space-y-4">
			<Input
				placeholder="Buscar por motivo o almacén..."
				value={search}
				onChange={(e) => setSearch(e.target.value)}
				className="max-w-sm"
			/>

			<div className="border rounded-lg overflow-hidden">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Fecha</TableHead>
							{/* Mostrar columna de producto solo si hay productName en los datos */}
							{filteredData.some((item) => (item as any).productName) && <TableHead>Producto</TableHead>}
							<TableHead className="w-[100px]">Tipo</TableHead>
							<TableHead className="w-[100px]">Cantidad</TableHead>
							<TableHead>Motivo</TableHead>
							<TableHead>Almacén</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{filteredData.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={filteredData.some((item) => (item as any).productName) ? 7 : 5}
									className="text-center py-8 text-muted-foreground"
								>
									No hay movimientos registrados
								</TableCell>
							</TableRow>
						) : (
							filteredData.map((item, idx) => {
								// Mapear campos del API a los campos esperados
								const typeKey = ((item as any).movementType?.toLowerCase() ||
									item.type?.toLowerCase() ||
									"movimiento") as keyof typeof typeLabels;
								const typeConfig = typeLabels[typeKey] || {
									label: (item as any).movementType || item.type || "Movimiento",
									variant: "secondary" as const,
								};
								const date = (item as any).createdAt || item.date;
								const reason = (item as any).notes || item.reason || "-";
								const warehouse = (item as any).warehouseName || item.warehouse || "-";
								const quantity = item.quantity || 0;
								const productName = (item as any).productName;

								return (
									<TableRow key={item.id || `kardex-${idx}`}>
										<TableCell className="text-sm">{date ? new Date(date).toLocaleDateString("es-ES") : "-"}</TableCell>
										{productName && <TableCell className="font-medium">{productName}</TableCell>}
										<TableCell>
											<Badge variant={typeConfig.variant}>{typeConfig.label}</Badge>
										</TableCell>
										<TableCell>
											<span className={typeKey.includes("salida") ? "text-red-600" : "text-green-600"}>
												{typeKey.includes("salida") ? "-" : "+"}
												{fNumber(quantity)}
											</span>
										</TableCell>
										<TableCell className="max-w-xs truncate">{reason}</TableCell>
										<TableCell className="text-sm">{warehouse}</TableCell>
									</TableRow>
								);
							})
						)}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}

export default KardexTable;
