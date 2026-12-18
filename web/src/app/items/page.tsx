import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import ItemsBrowser from "@/components/ItemsBrowser";

async function ItemsPageContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  return <ItemsBrowser initialQuery={typeof q === "string" ? q : ""} />;
}

export default function ItemsPage(props: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  return (
    <AppShell activePage="items">
      <Suspense
        fallback={
          <p aria-live="polite" className="py-16 text-center text-slate-600">
            Loading items...
          </p>
        }
      >
        <ItemsPageContent searchParams={props.searchParams} />
      </Suspense>
    </AppShell>
  );
}
