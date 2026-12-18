import { Suspense } from "react";
import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import ItemDetails from "@/components/ItemDetails";

async function ItemDetailPageContent(props: {
  params: Promise<{ itemId: string }>;
}) {
  const { itemId } = await props.params;
  const id = Number(itemId);
  if (!Number.isSafeInteger(id) || id < 1) {
    notFound();
  }

  return <ItemDetails id={id} key={id} />;
}

export default function ItemDetailPage(props: {
  params: Promise<{ itemId: string }>;
}) {
  return (
    <AppShell activePage="items">
      <Suspense
        fallback={
          <p aria-live="polite" className="py-16 text-center text-slate-600">
            Loading...
          </p>
        }
      >
        <ItemDetailPageContent params={props.params} />
      </Suspense>
    </AppShell>
  );
}
