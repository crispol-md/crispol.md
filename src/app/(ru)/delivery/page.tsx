import type { Metadata } from "next";
import { DeliveryPageView } from "@/components/pages/DeliveryPageView";
import { buildDeliveryMetadata } from "@/lib/seo";

export const metadata: Metadata = buildDeliveryMetadata("ru");

export default function DeliveryPage() {
  return <DeliveryPageView locale="ru" />;
}
