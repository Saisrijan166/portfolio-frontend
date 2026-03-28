"use client";

import Image from "next/image";
import { resolveAssetUrl } from "@/lib/publicUrls";

export type OAuthProvider = "google" | "github";

type OAuthProviderButtonsProps = {
  onSelect: (provider: OAuthProvider) => void;
  disabled?: boolean;
};

const providers: Array<{
  key: OAuthProvider;
  label: string;
  icon: string;
  iconSize: number;
}> = [
  { key: "google", label: "Google", icon: resolveAssetUrl("/icons/icons8-google-100.png"), iconSize: 42 },
  { key: "github", label: "GitHub", icon: resolveAssetUrl("/icons/icons8-github-64.png"), iconSize: 54 },
];

export default function OAuthProviderButtons({ onSelect, disabled = false }: OAuthProviderButtonsProps) {
  return (
    <div className="flex w-full items-start justify-center gap-6">
      {providers.map((provider) => (
        <button
          key={provider.key}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(provider.key)}
          aria-label={`Continue with ${provider.label}`}
          title={`Continue with ${provider.label}`}
          data-tooltip={`OAUTH_${provider.label.toUpperCase()}`}
          className="cursor-pointer group flex min-w-0 flex-1 flex-col items-center gap-2 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/12 bg-white/8 shadow-[0_10px_26px_rgba(0,0,0,0.22)] backdrop-blur-xl transition duration-200 group-hover:-translate-y-0.5 group-hover:border-white/30 group-hover:bg-white/15 md:h-16 md:w-16">
            <Image
              src={provider.icon}
              alt={provider.label}
              width={provider.iconSize}
              height={provider.iconSize}
              className="object-contain"
            />
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/56 sm:text-[11px]">
            {provider.label}
          </span>
        </button>
      ))}
    </div>
  );
}
