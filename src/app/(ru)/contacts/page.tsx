import type { Metadata } from "next";
import { ContactsPageView } from "@/components/pages/ContactsPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildContactsGraphJsonLd, buildContactsMetadata } from "@/lib/seo";

export const metadata: Metadata = buildContactsMetadata("ru");

export default function ContactsPage() {
  return (
    <>
      <JsonLd data={buildContactsGraphJsonLd("ru")} />
      <ContactsPageView locale="ru" />
    </>
  );
}
