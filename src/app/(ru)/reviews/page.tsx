import type { Metadata } from "next";
import { ReviewsPageView } from "@/components/pages/ReviewsPageView";
import { buildReviewsMetadata } from "@/lib/seo";

export const metadata: Metadata = buildReviewsMetadata("ru");

export default function ReviewsPage() {
  return <ReviewsPageView locale="ru" />;
}
