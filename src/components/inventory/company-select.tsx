import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/ui/select";
import companyService from "@/api/services/companyService";
import useCompanyStore from "@/store/companyStore";
import type { Company } from "#/entity";

export function CompanySelect() {
	const { activeCompany, actions } = useCompanyStore();

	const { data: companies = [] } = useQuery({
		queryKey: ["companies"],
		queryFn: () => companyService.getAllCompanies(),
		staleTime: 1000 * 60 * 5, // 5 minutos
	});

	const value = useMemo(() => activeCompany?.id || "", [activeCompany]);

	const handleChange = (companyId: string) => {
		const selected = companies.find((c: Company) => c.id === companyId);
		if (selected) {
			actions.setActiveCompany(selected);
		}
	};

	return (
		<div className="flex items-center gap-2">
			<label htmlFor="company-select" className="text-sm font-medium">
				Empresa:
			</label>
			<Select value={value} onValueChange={handleChange}>
				<SelectTrigger id="company-select" className="w-[200px]">
					<SelectValue placeholder="Seleccionar empresa..." />
				</SelectTrigger>
				<SelectContent>
					{companies.map((company: Company) => (
						<SelectItem key={company.id} value={company.id}>
							{company.name}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	);
}

export default CompanySelect;
