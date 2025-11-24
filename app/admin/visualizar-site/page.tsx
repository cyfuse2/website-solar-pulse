"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Loader2, RefreshCw, ExternalLink, Smartphone, Tablet, Laptop, Eye } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/admin/page-header";

export default function VisualizarSite() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentDevice, setCurrentDevice] = useState<"mobile" | "tablet" | "desktop">("desktop");
  const [url, setUrl] = useState("https://solarpulse.com.br");
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Simula o carregamento do iframe
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [url, isRefreshing]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setIsLoading(true);
    
    // Simula o recarregamento
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  const getDeviceWidth = () => {
    switch (currentDevice) {
      case "mobile": return "w-full max-w-[375px]";
      case "tablet": return "w-full max-w-[768px]";
      case "desktop": return "w-full";
      default: return "w-full";
    }
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Visualizar Site"
        actions={(
          <Link href={url} target="_blank">
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" />
              Abrir em Nova Aba
            </Button>
          </Link>
        )}
      />

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Visualização do Site</CardTitle>
          <CardDescription>
            Visualize como o site está sendo exibido para os visitantes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex-1">
                <Label htmlFor="url">URL</Label>
                <div className="flex space-x-2">
                  <Input 
                    id="url" 
                    value={url} 
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://solarpulse.com.br" 
                  />
                  <Button 
                    variant="outline" 
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                  >
                    {isRefreshing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <RefreshCw className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <Button 
                  variant={currentDevice === "mobile" ? "default" : "outline"} 
                  size="icon" 
                  onClick={() => setCurrentDevice("mobile")}
                  title="Visualizar em dispositivo móvel"
                >
                  <Smartphone className="h-4 w-4" />
                </Button>
                <Button 
                  variant={currentDevice === "tablet" ? "default" : "outline"} 
                  size="icon" 
                  onClick={() => setCurrentDevice("tablet")}
                  title="Visualizar em tablet"
                >
                  <Tablet className="h-4 w-4" />
                </Button>
                <Button 
                  variant={currentDevice === "desktop" ? "default" : "outline"} 
                  size="icon" 
                  onClick={() => setCurrentDevice("desktop")}
                  title="Visualizar em desktop"
                >
                  <Laptop className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="border rounded-lg p-1">
              <div className="bg-gray-100 p-2 flex items-center justify-between border-b">
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="bg-white">
                    {currentDevice.charAt(0).toUpperCase() + currentDevice.slice(1)}
                  </Badge>
                  <span className="text-sm text-gray-500">{url}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                  <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                  <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                </div>
              </div>
              
              <div className={`relative ${getDeviceWidth()} mx-auto h-[600px] bg-white`}>
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                  </div>
                )}
                
                <iframe 
                  src={url}
                  className={`w-full h-full border-0 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                  title="Visualização do site"
                  sandbox="allow-same-origin allow-scripts"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <div className="text-sm text-gray-500">
                <Eye className="inline-block mr-1 h-4 w-4" />
                Visualizando como visitante
              </div>
              <Button variant="link" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
                {isRefreshing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Atualizando...
                  </>
                ) : (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Atualizar visualização
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}