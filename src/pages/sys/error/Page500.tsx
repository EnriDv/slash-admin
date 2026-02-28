import { Button } from "@/ui/button";
import { Link } from "react-router";

export default function Page500() {
	return (
		<div className="flex items-center justify-center min-h-screen bg-background">
			<div className="text-center space-y-6">
				<div>
					<h1 className="text-6xl font-bold mb-2">500</h1>
					<p className="text-xl text-muted-foreground">Error del servidor</p>
				</div>
				<p className="text-muted-foreground max-w-md">
					Algo salió mal en el servidor. Por favor intenta de nuevo más tarde.
				</p>
				<Button asChild size="lg">
					<Link to="/dashboard">Volver al Dashboard</Link>
				</Button>
			</div>
		</div>
	);
}
