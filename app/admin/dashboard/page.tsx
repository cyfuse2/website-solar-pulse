"use client"

import { AdminHeader } from "@/components/admin/header"
import { Card } from "@/components/ui/card"
import PageHeader from "@/components/admin/page-header"
import Link from "next/link"
import {
  Users,
  FileText,
  DollarSign,
  TrendingUp,
  Calendar,
  MapPin,
} from "lucide-react"
import { useEffect, useState } from "react"

export default function AdminDashboardPage() {
  const [metrics, setMetrics] = useState<any>({
    clients: 0,
    clientsChange: '+0%',
    projects: 0,
    projectsChange: '+0%',
    revenue: 0,
    revenueLabel: 'R$ 0K',
    revenueChange: '+0%',
    growth: '0%',
    growthChange: '+0%',
  });
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch metrics
        const [clientsRes, projectsRes, eventsRes, quotesRes] = await Promise.all([
          fetch('/api/admin/clients'),
          fetch('/api/admin/projects'),
          fetch('/api/admin/events?upcoming=true'),
          fetch('/api/admin/quotes'),
        ]);

        const clients = clientsRes.ok ? await clientsRes.json() : [];
        const projects = projectsRes.ok ? await projectsRes.json() : [];
        const events = eventsRes.ok ? await eventsRes.json() : [];
        const quotes = quotesRes.ok ? await quotesRes.json() : [];

        const clientsCount = Array.isArray(clients) ? clients.length : 0;
        const projectsCount = Array.isArray(projects) ? projects.length : 0;

        // Month ranges
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        const prevMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);

        const isInRange = (d: Date, start: Date, end: Date) => d >= start && d < end;
        const parseDate = (v: any) => (v ? new Date(v) : new Date());
        const pctChange = (prev: number, curr: number) => {
          // Para empresas iniciando, não exibimos negativos
          if (prev === 0) return '+0%';
          const pct = Math.round(((curr - prev) / prev) * 100);
          return pct <= 0 ? '+0%' : `+${pct}%`;
        };

        // Clients MoM change
        const clientsCurr = Array.isArray(clients)
          ? clients.filter((c: any) => isInRange(parseDate(c.createdAt), monthStart, nextMonthStart)).length
          : 0;
        const clientsPrev = Array.isArray(clients)
          ? clients.filter((c: any) => isInRange(parseDate(c.createdAt), prevMonthStart, monthStart)).length
          : 0;
        const clientsChange = pctChange(clientsPrev, clientsCurr);

        // Projects MoM change
        const projectsCurr = Array.isArray(projects)
          ? projects.filter((p: any) => isInRange(parseDate(p.createdAt), monthStart, nextMonthStart)).length
          : 0;
        const projectsPrev = Array.isArray(projects)
          ? projects.filter((p: any) => isInRange(parseDate(p.createdAt), prevMonthStart, monthStart)).length
          : 0;
        const projectsChange = pctChange(projectsPrev, projectsCurr);

        // Revenue totals and MoM change (uses startDate when available, else createdAt)
        const totalRevenue = Array.isArray(projects)
          ? projects.reduce((sum: number, p: any) => sum + (p.value || 0), 0)
          : 0;
        const revenueInK = Math.round(totalRevenue / 1000);
        const revenueCurr = Array.isArray(projects)
          ? projects
              .filter((p: any) => {
                const d = parseDate(p.startDate || p.createdAt);
                return isInRange(d, monthStart, nextMonthStart);
              })
              .reduce((sum: number, p: any) => sum + (p.value || 0), 0)
          : 0;
        const revenuePrev = Array.isArray(projects)
          ? projects
              .filter((p: any) => {
                const d = parseDate(p.startDate || p.createdAt);
                return isInRange(d, prevMonthStart, monthStart);
              })
              .reduce((sum: number, p: any) => sum + (p.value || 0), 0)
          : 0;
        const revenueChange = pctChange(revenuePrev, revenueCurr);

        // Growth based on site leads (quotes) conversion rate MoM
        const quotesCurr = Array.isArray(quotes)
          ? quotes.filter((q: any) => isInRange(parseDate(q.createdAt), monthStart, nextMonthStart)).length
          : 0;
        const quotesPrev = Array.isArray(quotes)
          ? quotes.filter((q: any) => isInRange(parseDate(q.createdAt), prevMonthStart, monthStart)).length
          : 0;
        const conversionCurr = quotesCurr > 0 ? Math.round((projectsCurr / quotesCurr) * 100) : 0;
        const conversionPrev = quotesPrev > 0 ? Math.round((projectsPrev / quotesPrev) * 100) : 0;
        const growth = `${conversionCurr}%`;
        const growthChange = pctChange(conversionPrev, conversionCurr);

        setMetrics({
          clients: clientsCount,
          clientsChange,
          projects: projectsCount,
          projectsChange,
          revenue: totalRevenue,
          revenueLabel: `R$ ${revenueInK}K`,
          revenueChange,
          growth,
          growthChange,
        });

        // Set recent projects
        const projectsList = Array.isArray(projects) 
          ? projects.slice(0, 5).map((p: any) => ({
              id: p.id,
              client: p.client?.name || 'N/A',
              type: p.type || 'N/A',
              status: p.status || 'Pendente',
              date: p.startDate 
                ? new Date(p.startDate).toLocaleDateString('pt-BR')
                : new Date(p.createdAt).toLocaleDateString('pt-BR')
            }))
          : [];
        setRecentProjects(projectsList);

        const eventsList = Array.isArray(events)
          ? events
              .slice(0, 5)
              .map((e: any) => ({
                id: e.id,
                title: e.title,
                date: new Date(e.date).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: 'short'
                }),
                time: e.time || '',
                location: e.location || ''
              }))
          : [];
        setUpcomingEvents(eventsList);

      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  const stats = [
    { title: "Clientes", value: String(metrics.clients), icon: Users, change: metrics.clientsChange, color: "bg-blue-500" },
    { title: "Projetos", value: String(metrics.projects), icon: FileText, change: metrics.projectsChange, color: "bg-green-500" },
    { title: "Receita", value: metrics.revenueLabel, icon: DollarSign, change: metrics.revenueChange, color: "bg-purple-500" },
    { title: "Crescimento", value: metrics.growth, icon: TrendingUp, change: metrics.growthChange, color: "bg-orange-500" },
  ]

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <AdminHeader />

      <main className="flex-1 overflow-y-auto p-6">
          <PageHeader
            title="Dashboard"
            subtitle="Bem-vindo ao painel administrativo da Solar Pulse"
          />
          
          {/* Cards de estatísticas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.color}`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-green-500 font-medium">{stat.change}</span>
                  <span className="text-gray-500 ml-2">desde o último mês</span>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Projetos recentes */}
            <Card className="col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium">Projetos Recentes</h2>
                <Link href="/admin/projetos" className="text-sm text-blue-600 hover:text-blue-800">
                  Ver todos
                </Link>
              </div>
              
              <div className="overflow-x-auto">
                {recentProjects.length > 0 ? (
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {recentProjects.map((project: any) => (
                        <tr key={project.id}>
                          <td className="px-4 py-3 whitespace-nowrap">{project.client}</td>
                          <td className="px-4 py-3 whitespace-nowrap">{project.type}</td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              project.status === "Concluído" 
                                ? "bg-green-100 text-green-800" 
                                : project.status === "Em andamento"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}>
                              {project.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">{project.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <FileText className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm">Nenhum projeto encontrado</p>
                  </div>
                )}
              </div>
            </Card>
            
            {/* Próximos eventos */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium">Próximos Eventos</h2>
                <Link href="/admin/agenda" className="text-sm text-blue-600 hover:text-blue-800">
                  Ver agenda
                </Link>
              </div>
              
              <div className="space-y-4">
                {upcomingEvents.length > 0 ? (
                  upcomingEvents.map((event: any) => (
                    <Link 
                      key={event.id} 
                      href="/admin/agenda"
                      className="flex items-start p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <div className="flex-shrink-0 p-2 bg-blue-50 rounded-lg mr-3">
                        <Calendar className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="font-medium">{event.title}</p>
                        <p className="text-sm text-gray-500">
                          {event.date}{event.time && ` às ${event.time}`}
                        </p>
                        {event.location && (
                          <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="h-4 w-4" />
                            <span>{event.location}</span>
                          </p>
                        )}
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm">Nenhum evento agendado</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
      </main>
    </div>
  )
}
