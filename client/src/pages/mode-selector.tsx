import { Link } from "wouter";
import { Wind, User, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ModeSelector() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="text-center text-white p-8">
        <div className="mb-8">
          <Wind className="text-6xl mb-4 mx-auto" size={96} />
          <h1 className="text-4xl font-bold mb-2" data-testid="app-title">VayuNetra</h1>
          <p className="text-xl opacity-90">Real-time Air Quality Monitoring</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
          <Link href="/citizen" data-testid="button-citizen-mode">
            <Card className="cursor-pointer transition-all hover:scale-105 hover:shadow-xl">
              <CardContent className="p-8 text-center text-blue-800">
                <User className="mx-auto mb-4" size={64} />
                <h3 className="text-xl font-semibold mb-2">Citizen Mode</h3>
                <p className="text-gray-600">View air quality in your area</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/admin" data-testid="button-admin-mode">
            <Card className="cursor-pointer transition-all hover:scale-105 hover:shadow-xl">
              <CardContent className="p-8 text-center text-blue-800">
                <Settings className="mx-auto mb-4" size={64} />
                <h3 className="text-xl font-semibold mb-2">Admin Mode</h3>
                <p className="text-gray-600">Monitor and manage districts</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
