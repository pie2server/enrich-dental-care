"use client";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/sections/page-header";
import { clinic } from "@/config/clinic";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="pb-32">
      <PageHeader title="Something went wrong">
        <p>
          Try loading the page again. If you need the clinic now, call <a href={clinic.phone.href} className="text-link whitespace-nowrap">{clinic.phone.display}</a>.
        </p>
      </PageHeader>
      <div className="wrap">
        <Button onClick={reset}>Try again</Button>
      </div>
    </div>
  );
}
