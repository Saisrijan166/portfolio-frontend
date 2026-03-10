import TenantLanding from "@/components/tenant/TenantLanding";

export default async function TenantPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  return <TenantLanding tenant={tenant} />;
}
