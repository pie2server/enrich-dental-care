import { Container } from "@/components/layout/container";

export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <Container as="header" className="pt-36 pb-14 md:pt-48 md:pb-20">
      <h1 className="rise max-w-[16ch]">{title}</h1>
      {children && <div className="lead mt-6 max-w-2xl space-y-4">{children}</div>}
    </Container>
  );
}
