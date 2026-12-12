import AdminPage from "@/app/admin/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aura Attire Studio | Private Brand Administration",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SecretAdminOfficePage() {
  return <AdminPage />;
}

