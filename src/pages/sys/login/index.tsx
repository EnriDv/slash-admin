import { Button } from "@/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/card";
import { Link } from "react-router";

export default function LoginPage() {
	return (
		<div className="flex items-center justify-center min-h-screen bg-background">
			<Card className="w-full max-w-md">
				<CardHeader>
					<CardTitle>Iniciar Sesión</CardTitle>
					<CardDescription>Accede con tus credenciales</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="text-center text-muted-foreground">
						<p className="mb-4">Login page (placeholder)</p>
						<Button asChild>
							<Link to="/dashboard">Ir al Dashboard</Link>
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
