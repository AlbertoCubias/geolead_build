import { Report } from "@/components/geolead-flow";

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<{ property?: string; target?: string }> }) {
  const params = await searchParams;
  return <Report propertyId={params.property} target={params.target} />;
}
