import * as React from "react";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth/session";
import { getAllInquiries } from "@/lib/inquiries/store";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata: Metadata = {
  title: "JUBOH Companies Admin CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  let newInquiriesCount = 0;

  if (session) {
    try {
      const inquiries = await getAllInquiries();
      newInquiriesCount = inquiries.filter((i) => i.status === "NEW").length;
    } catch {
      newInquiriesCount = 0;
    }
  }

  return (
    <AdminShell
      userEmail={session?.email ?? null}
      newInquiriesCount={newInquiriesCount}
    >
      {children}
    </AdminShell>
  );
}
