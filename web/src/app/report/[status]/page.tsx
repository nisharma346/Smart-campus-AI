import { Suspense } from "react";
import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import ReportForm from "@/components/ReportForm";

async function ReportPageContent(props: {
  params: Promise<{ status: string }>;
}) {
  const { status } = await props.params;
  if (status !== "lost" && status !== "found") {
    notFound();
  }

  return <ReportForm status={status} />;
}

export default function ReportPage(props: {
  params: Promise<{ status: string }>;
}) {
  return (
    <AppShell>
      <Suspense
        fallback={
          <p aria-live="polite" className="py-16 text-center text-slate-600">
            Loading...
          </p>
        }
      >
        <ReportPageContent params={props.params} />
      </Suspense>
    </AppShell>
  );
}
