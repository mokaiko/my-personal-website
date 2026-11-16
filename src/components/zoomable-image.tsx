"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import type { ShowcaseImage } from "@/content/types";

interface ZoomableImageProps {
  image: ShowcaseImage;
  borderClassName: string;
  closeLabel: string;
}

/**
 * Thumbnail button that opens the full image in a native modal <dialog>.
 * Clicking anywhere in the dialog or pressing Esc closes it, as before.
 * The full image is only rendered while open and is served unoptimized,
 * so it keeps its original resolution and on-screen size.
 */
export function ZoomableImage({
  image,
  borderClassName,
  closeLabel,
}: ZoomableImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { source, alt } = image;

  const show = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        title={alt}
        onClick={show}
        className="flex w-full items-center justify-center rounded-sm p-0 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        <Image
          src={source.src}
          width={source.width}
          height={source.height}
          sizes="128px"
          alt={alt}
          className={`h-auto max-h-44 w-auto max-w-full rounded-sm border object-contain shadow-xs transition-transform duration-200 hover:scale-105 ${borderClassName}`}
        />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClose={() => setOpen(false)}
        onClick={close}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-black/75 p-4 text-gray-800 backdrop:bg-transparent"
      >
        {open && (
          <div className="flex h-full items-center justify-center">
            <div className="relative max-h-full max-w-4xl">
              <Image
                src={source.src}
                width={source.width}
                height={source.height}
                alt={alt}
                unoptimized
                // Rendered only after the user opens the dialog, so load it right away
                loading="eager"
                className="h-auto max-h-[80vh] w-full max-w-[90vw] rounded-lg shadow-2xl"
              />
              <button
                type="button"
                onClick={close}
                aria-label={closeLabel}
                className="absolute top-4 right-4 rounded-full bg-white p-2 shadow-lg transition-colors hover:bg-gray-100"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
