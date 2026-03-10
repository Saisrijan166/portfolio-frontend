import TenantShell from "@/components/tenant/TenantShell";

export default async function TenantPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  return <TenantShell tenant={tenant} />;
}
