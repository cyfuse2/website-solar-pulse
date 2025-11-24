import { redirect } from "next/navigation";

export default function AdminRootPage() {
  // Redirect /admin -> /admin/dashboard to avoid 404 (dashboard is in /admin/dashboard)
  redirect('/admin/dashboard');
}
