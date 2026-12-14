import { useEffect } from "react";
import HeroSequenceTyped from "@/components/sections/hero/HeroSequenceTyped";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  useEffect(() => {
    const origHtmlOverflow = document.documentElement.style.overflow;
    const origBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = origHtmlOverflow;
      document.body.style.overflow = origBodyOverflow;
    };
  }, []);

  return (
    <div className="h-full w-full overflow-hidden">
      <LoaderNotchSplit brand="Invisible Market" />

      <div
        id="home"
        data-webild-section="HeroSequenceTyped"
        data-webild-section-id="HeroSequenceTyped-1"
        data-section="home"
        data-scene
        className="h-full w-full overflow-hidden"
      >
        <HeroSequenceTyped
          label="Private Archive"
          title="Invisible Market"
          lines={[]}
          scrollHint=""
          imageSrc="https://img.b2bpic.net/free-photo/abstract-damaged-surface-texture-background_1055-6600.jpg"
          imageAlt="abstract dark textured surface"
          introDelay={0.4}
        />
      </div>
    </div>
  );
}
