import type { Metadata } from "next";
import { DeliveryPageView } from "@/components/pages/DeliveryPageView";
import { buildDeliveryMetadata } from "@/lib/seo";

export const metadata: Metadata = buildDeliveryMetadata("ro");

export default function RoDeliveryPage() {
  return <DeliveryPageView locale="ro" />;
}
