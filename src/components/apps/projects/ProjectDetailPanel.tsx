// src/components/apps/projects/ProjectDetailPanel.tsx

"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { projectsContent, ProjectItem } from "@/data/portfolioContent/projectsContent";
import { useWindowManager } from "@/lib/windowManager";
import { useDocumentViewerStore } from "@/store/useDocumentViewerStore";
import { AppActions } from "@/components/system/AppActions";
import GlobalLoader from "@/components/system/GlobalLoader";

const ImageModal = dynamic(
  () => import("./ImageModal").then((mod) => mod.ImageModal),
  {
    ssr: false,
    loading: () => null,
  }
);

type Props = {
  item: ProjectItem | null;
};

export function ProjectDetailPanel({ item }: Props) {
  const APP_ID = "projects";
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const { open } = useWindowManager.getState();
  const { openDocument } = useDocumentViewerStore();
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  if (!item)
    return (
      <div className="flex items-center justify-center h-full opacity-50 text-lg">
        Select a project to view details
      </div>
    );

  return (
    <div className="p-4 lg:p-8 space-y-6 lg:space-y-8 overflow-y-auto no-scrollbar h-full">

      <div>
        <h2 className="text-lg font-semibold opacity-80">{item.name}</h2>
        <div className="h-px bg-[var(--os-border)] mt-1 opacity-50" />
      </div>

      {(item.type || item.status || item.year) && (
        <div className="text-[14px] pl-2 space-y-2 opacity-70 border-l-2 rounded-[7px] border-[var(--os-border)]">
          {item.type && <div>Type: {item.type}</div>}
          {item.status && <div>Status: {item.status}</div>}
          {item.year && <div>Year: {item.year}</div>}
        </div>
      )}

      {/* LINKS */}
      {(item.links?.live || item.links?.source || item.links?.pdf) && (
        <div className="flex gap-5 text-[14px] text-orange-600 flex-wrap">
          {item.links.live && (
            <a
              data-tooltip="LIVE_PROJECT"
              href={item.links.live} target="_blank"
              className="active:translate-y-1 underline opacity-80 hover:opacity-100 border border-[var(--os-border)] rounded-full px-3 py-1.5">
              Live Demo
            </a>
          )}
          {item.links.source && (
            <a
              data-tooltip="SOURCE_CODE"
              href={item.links.source} target="_blank"
              className="active:translate-y-1 underline opacity-80 hover:opacity-100 border border-[var(--os-border)] rounded-full px-3 py-1.5">
              Source Code
            </a>
          )}
          {/* PDF */}
          {item.links?.pdf && (
            <button
              data-tooltip="VIEW_DOCUMENT"
              onClick={() => {
                openDocument(item.links!.pdf!, item.name);
                open("documentViewer");
              }}
              className="active:translate-y-1 underline cursor-pointer opacity-80 hover:opacity-100 border border-[var(--os-border)] rounded-full px-3 py-1.5"
            >
              View Document
            </button>
          )}
        </div>
      )}

      {item.overview?.trim() && (
        <p className="text-[14.5px] opacity-70 leading-relaxed border border-[var(--os-border)] rounded p-2 ">
          {item.overview}
        </p>
      )}

      {/* Tech */}
      {!!item.techStack?.filter(Boolean).length && (
        <div className="flex flex-wrap gap-3">
          {item.techStack.filter(Boolean).map((tech) => (
            <span
              key={tech}
              className="text-[13px] px-3 py-1 border border-[var(--os-border)] rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* VIDEO */}
      {item.media?.video && (
        <video
          controls
          preload="none"
          className="w-full rounded border border-[var(--os-border)]"
        >
          <source src={item.media.video} />
        </video>
      )}

      {/* IMAGES */}
      {(item.media?.screenshots?.length ?? 0) > 0 && (
        <div className="grid gap-4 lg:gap-5 grid-cols-2 lg:grid-cols-3">
          {item.media!.screenshots!.map((img) => {
            const isLoaded = loadedImages[img];

            return (
              <div
                data-tooltip="CLICK_IMAGE"
                key={img}
                className="relative w-full aspect-video overflow-hidden rounded border border-[var(--os-border)] cursor-pointer hover:opacity-90 transition"
                onClick={() =>
                  setPreviewIndex(item.media!.screenshots!.indexOf(img))
                }
              >
                {!isLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[var(--os-bg)] rounded">
                    <GlobalLoader size="sm" />
                  </div>
                )}

                <Image
                  src={img}
                  alt={`Screenshot of ${item.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw,
                 (max-width: 1024px) 50vw,
                 33vw"
                  className={`object-cover transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  onLoadingComplete={() =>
                    setLoadedImages((prev) => ({ ...prev, [img]: true }))
                  }
                />
              </div>
            );
          })}
        </div>
      )}


      {previewIndex !== null && (
        <ImageModal
          images={item.media?.screenshots ?? []}
          currentIndex={previewIndex}
          onClose={() => setPreviewIndex(null)}
          onChange={(index) => setPreviewIndex(index)}
        />

      )}

      {projectsContent.actions.length > 0 && (
        <div className="pt-4 mt-8">
          <AppActions
            actions={projectsContent.actions}
            parentAppId={APP_ID}
          />
        </div>
      )}
    </div>
  );
}
