import type { Metadata } from "next";
import { ContactsPageView } from "@/components/pages/ContactsPageView";
import { buildContactsMetadata } from "@/lib/seo";

export const metadata: Metadata = buildContactsMetadata("ro");

export default function RoContactsPage() {
  return <ContactsPageView locale="ro" />;
}
