import { AdminHeader } from "@/components/admin/header";
import PageHeader from "@/components/admin/page-header";
import { Card } from "@/components/ui/card";

export default function GaleriaAdminPage() {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <AdminHeader />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader title="Galeria" subtitle="Gerencie imagens e galerias do site" />

        <Card className="p-6">
          <p className="text-gray-600">A galeria ainda não possui imagens. Faça upload de fotos para exibir no site.</p>
        </Card>
      </main>
    </div>
  );
}
