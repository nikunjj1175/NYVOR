import { redirect } from "next/navigation";
import AdminNav from "@/components/admin/AdminNav";
import { getCurrentAdmin } from "@/lib/auth";

export default async function AdminProtectedLayout({ children }) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-full md:grid md:grid-cols-[16rem_1fr]">
      <AdminNav email={admin.email} />
      <div className="px-4 py-8 sm:px-8">{children}</div>
    </div>
  );
}
