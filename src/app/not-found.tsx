import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="pb-32">
      <PageHeader title="We cannot find that page">
        <p>The link may be old or mistyped.</p>
      </PageHeader>
      <div className="wrap">
        <Button asChild>
          <Link href="/">Go to the home page</Link>
        </Button>
      </div>
    </div>
  );
}
