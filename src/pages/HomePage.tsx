import HeroSequenceTyped from "@/components/sections/hero/HeroSequenceTyped";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <LoaderNotchSplit
        brand="Invisible Market"
      />

      <div id="home" data-webild-section="HeroSequenceTyped" data-webild-section-id="HeroSequenceTyped-1" data-section="home" data-scene>
        <HeroSequenceTyped
          label="Private Archive"
          title="Invisible Market"
          lines={[]}
          primaryButton={{
            text: "By inquiry.",
            href: "/inquiry"
          }}
          secondaryButton={{
            text: "Projects",
            href: "/projects"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/abstract-damaged-surface-texture-background_1055-6600.jpg"
          imageAlt="abstract dark textured surface"
          introDelay={0.4}
        />
      </div>
    </>
  );
}
