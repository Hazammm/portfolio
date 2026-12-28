"use client";

import { useEffect, useRef, useState } from "react";

/** Visit-counter badge. Each page view loads it once; it hides itself if the counter service is unreachable. */
export function VisitCounter({ src }: { src: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // The image can fail before hydration, when onError never fires, so check once after mount.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return null;

  return (
    // A plain <img> on purpose: the image optimizer would cache the badge and stop the count.
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt="Site visits" height={20} className="h-5 w-auto" onError={() => setFailed(true)} />
  );
}
