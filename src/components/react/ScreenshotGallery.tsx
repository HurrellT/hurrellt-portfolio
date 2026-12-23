import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { messages } from "@/lib/i18n";

interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

interface Props {
  gallery: { width: number; height: number; images: Screenshot[]; initialImage?: string };
  labels: typeof messages.en.gallery;
  imageTransitionName: string;
  showcase?: boolean;
}

const overlayArrowClass = "pointer-events-auto border-white/20 bg-black/80 text-white hover:bg-black hover:text-white dark:border-white/20 dark:bg-black/80 dark:hover:bg-black";
const captionRowClass = "col-start-1 row-start-1 flex flex-wrap content-start items-baseline justify-between gap-x-4 gap-y-1";

export function ScreenshotGallery({ gallery, labels, imageTransitionName, showcase = false }: Props) {
  const headingId = useId();
  const hintId = useId();
  const viewerTitleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { images, width, height, initialImage } = gallery;
  const isPortrait = height > width;
  const [index, setIndex] = useState(() => Math.max(0, images.findIndex((image) => image.src === initialImage)));
  const total = images.length;
  const screenshot = images[index];
  const src = `/images/${screenshot.src}`;

  const position = (slide: number) => labels.position
    .replace("{current}", String(slide + 1))
    .replace("{total}", String(total));

  const cycle = (direction: -1 | 1) => {
    setIndex((current) => (current + direction + total) % total);
  };

  const navigateWithKeys = (event: KeyboardEvent) => {
    if (total < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      event.stopPropagation();
      cycle(event.key === "ArrowLeft" ? -1 : 1);
    }
  };

  const arrow = (direction: -1 | 1, className?: string) => {
    const Icon = direction === -1 ? ChevronLeft : ChevronRight;
    return (
      <Button
        type="button"
        size="icon"
        variant="outline"
        className={className}
        aria-label={direction === -1 ? labels.previous : labels.next}
        onClick={() => cycle(direction)}
      >
        <Icon aria-hidden="true" />
      </Button>
    );
  };

  const dots = (
    <div className="flex flex-wrap justify-center">
      {images.map((image, slide) => (
        <button
          key={image.src}
          type="button"
          aria-label={`${labels.select} ${position(slide)}: ${image.caption}`}
          aria-current={slide === index ? "true" : undefined}
          className="group grid size-7 place-items-center rounded-full outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring sm:size-9"
          onClick={() => setIndex(slide)}
        >
          <span aria-hidden="true" className={`size-2.5 rounded-full ${slide === index ? "bg-foreground" : "bg-muted-foreground/40 group-hover:bg-muted-foreground"}`} />
        </button>
      ))}
    </div>
  );

  const captionContent = (image: Screenshot, slide: number) => (
    <>
      <span>{image.caption}</span>
      {total > 1 && <span className="shrink-0 tabular-nums">{position(slide)}</span>}
    </>
  );

  const caption = (className = "") => (
    <figcaption className={`grid text-sm text-muted-foreground ${className}`} aria-live="polite" aria-atomic="true">
      {/* Reserve space for the tallest caption at the current width. */}
      {isPortrait && images.map((image, slide) => (
        <div key={image.src} className={`invisible ${captionRowClass}`} aria-hidden="true">
          {captionContent(image, slide)}
        </div>
      ))}
      <div className={captionRowClass}>{captionContent(screenshot, index)}</div>
    </figcaption>
  );

  return (
    <section aria-labelledby={headingId} aria-roledescription={labels.carousel} onKeyDown={navigateWithKeys}>
      <h2 id={headingId} className="sr-only">{labels.title}</h2>
      <p id={hintId} className="sr-only">{labels.hint}</p>
      <figure className={isPortrait ? "mx-auto max-w-sm" : undefined}>
        <div className={isPortrait ? "relative mx-auto w-fit max-w-full" : "relative"}>
          <button
            ref={triggerRef}
            data-gallery-open={showcase || undefined}
            type="button"
            aria-haspopup="dialog"
            aria-label={`${labels.open}: ${screenshot.alt}`}
            aria-describedby={hintId}
            className="group relative block w-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={() => dialogRef.current?.showModal()}
          >
            <img
              src={src}
              alt={screenshot.alt}
              width={width}
              height={height}
              style={{ viewTransitionName: imageTransitionName }}
              className={isPortrait
                ? "mx-auto block h-auto max-h-[65svh] w-auto max-w-full rounded-lg"
                : "block h-auto w-full rounded-lg"}
            />
            <span className="absolute right-3 bottom-3 rounded-md border border-white/20 bg-black/80 p-2 text-white group-hover:bg-black">
              <Maximize2 className="size-4" aria-hidden="true" />
            </span>
          </button>
          {!showcase && total > 1 && (
            <div className={`pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between ${isPortrait ? "sm:-inset-x-12" : "sm:inset-x-3"}`}>
              {arrow(-1, overlayArrowClass)}
              {arrow(1, overlayArrowClass)}
            </div>
          )}
        </div>
        {showcase ? (
          <figcaption className="showcase-controls">
            {arrow(-1)}
            <span aria-live="polite">{screenshot.caption} <span className="sr-only">{position(index)}</span></span>
            {arrow(1)}
          </figcaption>
        ) : caption("mt-3")}
      </figure>
      {!showcase && total > 1 && dots}

      <dialog
        ref={dialogRef}
        data-screenshot-viewer
        aria-labelledby={viewerTitleId}
        className={`fixed inset-0 m-auto max-h-[92dvh] w-11/12 overflow-auto rounded-xl border bg-background text-foreground shadow-2xl backdrop:bg-black/80 ${isPortrait ? "max-w-lg" : "max-w-[96rem]"}`}
        onClose={() => triggerRef.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="space-y-3 p-3 sm:p-4">
          <div className="flex items-center justify-between gap-4">
            <h2 id={viewerTitleId} className="font-semibold">{labels.title}</h2>
            <Button type="button" size="icon" variant="outline" aria-label={labels.close} onClick={() => dialogRef.current?.close()}>
              <X aria-hidden="true" />
            </Button>
          </div>
          <figure className="space-y-3">
            <img src={src} alt={screenshot.alt} width={width} height={height} loading="lazy" className="block h-auto max-h-[65dvh] w-full rounded-md bg-muted object-contain" />
            {caption()}
          </figure>
          {total > 1 && (
            <div className="flex items-center justify-between gap-1">
              {arrow(-1)}
              {dots}
              {arrow(1)}
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
