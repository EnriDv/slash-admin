import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/ui/table";
import { Input } from "@/ui/input";
import { useState, useMemo } from "react";
import type { Stock } from "#/entity";
import { fNumber } from "@/utils/format-number";

interface StockTableProps {
	data: Stock[];
	isLoading?: boolean;
	showWarehouse?: boolean;
}

export function StockTable({ data, isLoading, showWarehouse = false }: StockTableProps) {
	const [search, setSearch] = useState("");

	const filteredData = useMemo(() => {
		if (!search) return data;
		return data.filter((item) => {
			const name = (item as any).productName || item.product?.name || "";
			const code = (item as any).productCode || item.product?.code || "";
			return name.toLowerCase().includes(search.toLowerCase()) || code.toLowerCase().includes(search.toLowerCase());
		});
	}, [data, search]);

	if (isLoading) {
		return <div className="text-center py-8">Cargando...</div>;
	}

	return (
		<div className="space-y-4">
			<Input
				placeholder="Buscar por nombre o código..."
				value={search}
				onChange={(e) => setSearch(e.target.value)}
				className="max-w-sm"
			/>

			<div className="border rounded-lg overflow-hidden">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="w-[100px]">Código</TableHead>
							<TableHead>Nombre</TableHead>
							{showWarehouse && <TableHead>Almacén</TableHead>}
							<TableHead className="w-[120px]">Stock</TableHead>
							<TableHead className="text-right w-[100px]">Actualizado</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{filteredData.length === 0 ? (
							<TableRow>
								<TableCell colSpan={showWarehouse ? 5 : 4} className="text-center py-8 text-muted-foreground">
									No hay datos de stock
								</TableCell>
							</TableRow>
						) : (
							filteredData.map((item) => {
								const name = (item as any).productName || item.product?.name || "-";
								const code = (item as any).productCode || item.product?.code || "-";
								const warehouseName = (item as any).warehouseName || item.warehouse?.name || "-";
								return (
									<TableRow key={item.id || `stock-${item.productId}-${item.warehouseId}`}>
										<TableCell className="font-mono text-sm">{code}</TableCell>
										<TableCell>{name}</TableCell>
										{showWarehouse && <TableCell>{warehouseName}</TableCell>}
										<TableCell>
											<span className={item.quantity === 0 ? "text-red-600 font-bold" : ""}>
												{fNumber(item.quantity)}
											</span>
										</TableCell>
										<TableCell className="text-right text-sm text-muted-foreground">
											{(item as any).lastMovementAt ? new Date((item as any).lastMovementAt).toLocaleDateString() : "-"}
										</TableCell>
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

export default StockTable;
