// src/components/desktop/wallpaper/ImageWallpaper.tsx

"use client";

export default function ImageWallpaper({
    src
}: {
    src: string;
}) {

    return (
        <div
            className="absolute inset-0 z-[0]"
            style={{
                backgroundImage: `url(${src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        />
    );
}
