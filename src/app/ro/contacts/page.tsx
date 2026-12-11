import type { Metadata } from "next";
import { ContactsPageView } from "@/components/pages/ContactsPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildContactsGraphJsonLd, buildContactsMetadata } from "@/lib/seo";

export const metadata: Metadata = buildContactsMetadata("ro");

export default function RoContactsPage() {
  return (
    <>
      <JsonLd data={buildContactsGraphJsonLd("ro")} />
      <ContactsPageView locale="ro" />
    </>
  );
}
