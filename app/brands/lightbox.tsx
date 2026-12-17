"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { GalleryImage } from "./data";

export function LightboxGallery({
  images,
  name,
}: {
  images: GalleryImage[];
  name: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (index === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowRight")
        setIndex((i) => (i === null ? null : (i + 1) % images.length));
      if (event.key === "ArrowLeft")
        setIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, images.length]);

  return (
    <>
      <div className="entity-gallery">
        {images.map((image, i) => (
          <motion.button
            type="button"
            className="gallery-thumb"
            key={image.src}
            onClick={() => setIndex(i)}
            layoutId={`gallery-${image.src}`}
            whileHover={reduce ? undefined : { scale: 1.025 }}
            aria-label={`Buka gambar: ${image.caption}`}
          >
            <img
              src={image.src}
              alt={image.caption}
              width={1200}
              height={800}
              loading="lazy"
            />
            <span>{image.caption}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Galeri ${name}`}
          >
            <motion.img
              key={images[index].src}
              className="lightbox-image"
              layoutId={`gallery-${images[index].src}`}
              src={images[index].src}
              alt={images[index].caption}
              onClick={(event) => event.stopPropagation()}
            />
            <div className="lightbox-bar" onClick={(event) => event.stopPropagation()}>
              <span>
                {index + 1} / {images.length} · {images[index].caption}
              </span>
              <div>
                <button
                  type="button"
                  aria-label="Gambar sebelumnya"
                  onClick={() =>
                    setIndex((i) =>
                      i === null ? null : (i - 1 + images.length) % images.length,
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Gambar berikutnya"
                  onClick={() =>
                    setIndex((i) =>
                      i === null ? null : (i + 1) % images.length,
                    )
                  }
                >
                  →
                </button>
                <button type="button" aria-label="Tutup galeri" onClick={() => setIndex(null)}>
                  ×
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
