// How to play, above the intro in the scroll: swipe down or tap "how to play?"
// to get here. Figma: 145:1355.
import { useEffect, useRef, useState, type Ref } from "react";
import { HowToPlayContent } from "@/app/components/how-to-play";
import PageColor from "@/app/components/page-color";

export default function HowToPlayStep({
  ref,
  onBack,
}: {
  ref: Ref<HTMLElement>;
  onBack: () => void;
}) {
  const body = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    // Counts once it crosses the middle of the window
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin: "-50% 0px" },
    );
    observer.observe(body.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="flex min-h-dvh snap-start snap-always flex-col">
      <div ref={body} className="flex flex-1 flex-col bg-accent text-accent-content">
        {/* Colors the browser's bars to match, while here */}
        {onScreen && <PageColor />}
        <HowToPlayContent onBack={onBack} />
      </div>
    </section>
  );
}
