import TenantShell from "@/components/tenant/TenantShell";

export default function PortfolioPathPage({
  params,
}: {
  params: { username: string };
}) {
  return <TenantShell tenant={params.username} />;
}
