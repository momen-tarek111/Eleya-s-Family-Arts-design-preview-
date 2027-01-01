import { m, useReducedMotion } from "motion/react";
import { useState } from "react";

import { buildResponsiveSrcSet, transformCloudinaryUrl } from "../../lib/cloudinary.js";
import { cn } from "../../lib/cn.js";

interface CurtainImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}

const GALLERY_EASE = [0.22, 1, 0.36, 1] as const;
const FALLBACK_ARTWORK_IMAGE = "/images/terracotta-geometry.svg";

export function CurtainImage({
  src,
  alt,
  aspectClassName = "aspect-[4/5]",
  className,
  imgClassName,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
}: CurtainImageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const effectiveSrc = failedSrc === src ? FALLBACK_ARTWORK_IMAGE : src;
  const optimizedSrc = transformCloudinaryUrl(effectiveSrc, { width: priority ? 1200 : 800 });
  const srcSet = buildResponsiveSrcSet(effectiveSrc);

  return (
    <div className={cn("bg-mat relative overflow-hidden", aspectClassName, className)}>
      <m.div
        initial={
          prefersReducedMotion ? { opacity: 0 } : { clipPath: "inset(14% 0% 0% 0%)", opacity: 0.2 }
        }
        whileInView={
          prefersReducedMotion ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
        }
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.72, ease: GALLERY_EASE }}
        className="h-full w-full"
      >
        <m.img
          src={optimizedSrc}
          {...(srcSet !== undefined ? { srcSet } : {})}
          sizes={sizes}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailedSrc(src)}
          initial={{ scale: prefersReducedMotion ? 1 : 1.07 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.85, ease: GALLERY_EASE }}
          className={cn(
            "h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform",
            imgClassName,
          )}
        />
      </m.div>
    </div>
  );
}
