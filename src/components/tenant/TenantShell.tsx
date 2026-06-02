"use client";

import DesktopShell from "@/components/desktop/DesktopShell";
import PortfolioNotFoundScreen from "@/components/system/PortfolioNotFoundScreen";
import GlobalLoader from "@/components/system/GlobalLoader";
import TemplateRenderer from "@/components/templates/TemplateRenderer";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { publicAppRegistry } from "@/lib/appRegistry";
import { usePortfolio } from "@/context/PortfolioContext";

interface Props {
  tenant: string;
}

export default function TenantShell({ tenant }: Props) {
  return (
    <PortfolioProvider username={tenant}>
      <TenantShellContent tenant={tenant} />
    </PortfolioProvider>
  );
}

function TenantShellContent({ tenant }: { tenant: string }) {
  const { data, loading, loaded, exists, error } = usePortfolio();

  if (loading && !loaded) {
    return (
      <div className="flex min-h-screen w-screen items-center justify-center bg-black">
        <GlobalLoader label="Loading portfolio workspace . . ." />
      </div>
    );
  }

  if (!exists || !data) {
    return <PortfolioNotFoundScreen username={tenant} detail={error} />;
  }

  // Allow URL query parameter to preview templates
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const previewTemplate = searchParams?.get('preview_template');
  
  const activeTemplate = previewTemplate || data.template;

  if (activeTemplate && activeTemplate !== 'linux-os') {
    return <TemplateRenderer template={activeTemplate} username={tenant} isPreview={!!previewTemplate} />;
  }

  return <DesktopShell registry={publicAppRegistry} />;
}
