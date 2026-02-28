import { Button } from "@/ui/button";
import { Link } from "react-router";

export default function Page403() {
	return (
		<div className="flex items-center justify-center min-h-screen bg-background">
			<div className="text-center">
				<h1 className="text-4xl font-bold">403</h1>
				<p className="text-muted-foreground mt-2 mb-4">No tienes permiso para acceder a esta página</p>
				<Button asChild>
					<Link to="/dashboard">Volver al Dashboard</Link>
				</Button>
			</div>
		</div>
	);
}
