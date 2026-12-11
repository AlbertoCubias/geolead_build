import { Gallery } from "@/components/geolead-flow";

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<{ target?: string }> }) {
  const params = await searchParams;
  return <Gallery target={params.target} />;
}
