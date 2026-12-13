import type { Metadata } from "next";
import { ReviewsPageView } from "@/components/pages/ReviewsPageView";
import { buildReviewsMetadata } from "@/lib/seo";

export const metadata: Metadata = buildReviewsMetadata("ro");

export default function ReviewsRoPage() {
  return <ReviewsPageView locale="ro" />;
}
