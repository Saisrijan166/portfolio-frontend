import TenantShell from "@/components/tenant/TenantShell";

export default async function PortfolioPathPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return <TenantShell tenant={username} />;
}
