import type { Metadata } from "next";
import ClientCourseLoader from "./client-only-loader";

export const metadata: Metadata = {
  title: "Course | Sangalo Tech",
};

export default async function Page({ params }: { params: { slug: string } | Promise<{ slug: string }> }) {
  // Unwrap params if it's a promise
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  return <ClientCourseLoader slug={slug} />;
}
