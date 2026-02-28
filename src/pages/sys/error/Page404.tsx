import { Button } from "@/ui/button";
import { Link } from "react-router";

export default function Page404() {
	return (
		<div className="flex items-center justify-center min-h-screen bg-background">
			<div className="text-center space-y-6">
				<div>
					<h1 className="text-6xl font-bold mb-2">404</h1>
					<p className="text-xl text-muted-foreground">Página no encontrada</p>
				</div>
				<p className="text-muted-foreground max-w-md">
					La página que buscas no existe. Por favor verifica la URL e intenta de nuevo.
				</p>
				<Button asChild size="lg">
					<Link to="/dashboard">Volver al Dashboard</Link>
				</Button>
			</div>
		</div>
	);
}
