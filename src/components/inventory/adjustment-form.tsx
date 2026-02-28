import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Textarea } from "@/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/ui/select";
import type { StockAdjustmentRequest } from "#/entity";
import type { Product } from "#/entity";
import type { Warehouse } from "#/entity";

const adjustmentSchema = z.object({
	productId: z.string().min(1, "Debes seleccionar un producto"),
	quantity: z.coerce.number().int("Debe ser un número entero").positive("La cantidad debe ser positiva"),
	warehouseId: z.string().optional(),
	reason: z.string().min(3, "El motivo debe tener al menos 3 caracteres"),
});

type AdjustmentFormData = z.infer<typeof adjustmentSchema>;

interface AdjustmentFormProps {
	products: Product[];
	warehouses?: Warehouse[];
	onSubmit: (data: StockAdjustmentRequest) => Promise<any>;
	isLoading?: boolean;
}

export function AdjustmentForm({ products, warehouses = [], onSubmit, isLoading }: AdjustmentFormProps) {
	const form = useForm<AdjustmentFormData>({
		resolver: zodResolver(adjustmentSchema),
		defaultValues: {
			productId: "",
			quantity: undefined,
			warehouseId: "",
			reason: "",
		},
	});

	const handleSubmit = async (data: AdjustmentFormData) => {
		try {
			await onSubmit({
				productId: data.productId,
				quantity: data.quantity,
				warehouseId: data.warehouseId || undefined,
				reason: data.reason,
			});
			form.reset();
		} catch (error) {
			console.error("Error:", error);
		}
	};

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 max-w-2xl">
				<FormField
					control={form.control}
					name="productId"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Producto</FormLabel>
							<Select value={field.value} onValueChange={field.onChange}>
								<FormControl>
									<SelectTrigger>
										<SelectValue placeholder="Seleccionar producto..." />
									</SelectTrigger>
								</FormControl>
								<SelectContent>
									{products.map((product) => (
										<SelectItem key={product.id} value={product.id}>
											{product.code} - {product.name}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							<FormMessage />
						</FormItem>
					)}
				/>

				<FormField
					control={form.control}
					name="quantity"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Cantidad</FormLabel>
							<FormControl>
								<Input type="number" placeholder="Ej: 50" {...field} />
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				{warehouses.length > 0 && (
					<FormField
						control={form.control}
						name="warehouseId"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Almacén (Opcional)</FormLabel>
								<Select value={field.value} onValueChange={field.onChange}>
									<FormControl>
										<SelectTrigger>
											<SelectValue placeholder="Seleccionar almacén..." />
										</SelectTrigger>
									</FormControl>
									<SelectContent>
										{warehouses.map((warehouse) => (
											<SelectItem key={warehouse.id} value={warehouse.id}>
												{warehouse.name}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
								<FormMessage />
							</FormItem>
						)}
					/>
				)}

				<FormField
					control={form.control}
					name="reason"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Motivo</FormLabel>
							<FormControl>
								<Textarea
									placeholder="Describe el motivo del ajuste (ej: conteo físico, merma, error de entrada, etc)"
									className="resize-none"
									rows={4}
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				<Button type="submit" size="lg" disabled={isLoading}>
					{isLoading ? "Registrando..." : "Registrar Ajuste"}
				</Button>
			</form>
		</Form>
	);
}

export default AdjustmentForm;
