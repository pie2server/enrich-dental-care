import { PageHeader } from "@/components/sections/page-header";

export default function Loading() {
  return (
    <div role="status" className="min-h-[70rem]">
      <PageHeader title="Request an appointment">
        <p>Loading the form…</p>
      </PageHeader>
    </div>
  );
}
