import type { Metadata } from "next";
import { ContactsPageView } from "@/components/pages/ContactsPageView";
import { buildContactsMetadata } from "@/lib/seo";

export const metadata: Metadata = buildContactsMetadata("ru");

export default function ContactsPage() {
  return <ContactsPageView locale="ru" />;
}
