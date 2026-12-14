import HeroSequenceTyped from "@/components/sections/hero/HeroSequenceTyped";
import GalleryNotchCases from "@/components/sections/gallery/GalleryNotchCases";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import CtaPathLines from "@/components/sections/statement/CtaPathLines";
import TeamSweepPortraits from "@/components/sections/team/TeamSweepPortraits";
import TestimonialNotchVideo from "@/components/sections/testimonial/TestimonialNotchVideo";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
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
          lines={[
            "Creative counsel for work not yet meant to be seen.",
            "Private commissions and collaborations.",
            "All work is undertaken in strict confidence."
          ]}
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
          introDelay={2.1}
        />
      </div>

      <div id="gallery-notch-cases" data-webild-section="GalleryNotchCases" data-webild-section-id="GalleryNotchCases-1" data-section="gallery-notch-cases">
        <GalleryNotchCases
          label="Practice / Literature"
          title="Literary Fiction & Intellectual Property"
          ariaLabel="Literature practice portfolio"
          items={[
            {
              tag: "Literature",
              meta: "Folio I",
              title: "Original Fiction",
              description: "Long-form narrative development, structural architecture, and psychological character building for standalone prose.",
              imageSrc: "https://img.b2bpic.net/free-photo/glasses-book-paper-glass-coffee_169016-29135.jpg",
              imageAlt: "Glasses a book and a paper glass of coffee",
              href: "/inquiry"
            },
            {
              tag: "Literature",
              meta: "Folio II",
              title: "IP Development",
              description: "Building distinct narrative worlds and complex literary concepts designed for long-term depth and adaptation.",
              imageSrc: "https://img.b2bpic.net/free-photo/overhead-view-eyeglasses-spiral-notepad-currency-map-wristwatch-pen-wooden-plank-background_23-2147958174.jpg",
              imageAlt: "An overhead view of eyeglasses on spiral notepad; currency; map; wristwatch and pen on wooden plank background",
              href: "/inquiry"
            },
            {
              tag: "Literature",
              meta: "Folio III",
              title: "Adaptation Architecture",
              description: "Translating complex literary works and non-fiction texts into precise cinematic outlines and screen treatments.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-film-texture-details_23-2149368462.jpg",
              imageAlt: "close up of film texture",
              href: "/inquiry"
            },
            {
              tag: "Literature",
              meta: "Folio IV",
              title: "Voice & Structure",
              description: "Refining narrative cadence, interior monologue, and unconventional storytelling techniques for published fiction.",
              imageSrc: "https://img.b2bpic.net/free-photo/view-vintage-radio-station_23-2150315176.jpg",
              imageAlt: "View of vintage radio station",
              href: "/inquiry"
            },
            {
              tag: "Literature",
              meta: "Folio V",
              title: "Character Psychology",
              description: "Forensic examination of human motivation, undisclosed desires, and behavioral consistency in complex characters.",
              imageSrc: "https://img.b2bpic.net/free-photo/mid-shot-woman-holding-headphones-head-bookstore_23-2148397137.jpg",
              imageAlt: "Mid shot woman holding headphones on head in bookstore",
              href: "/inquiry"
            },
            {
              tag: "Literature",
              meta: "Folio VI",
              title: "Unconventional Structures",
              description: "Developing non-linear chronologies, fragmented testimonies, and specialized prose frameworks for independent projects.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-vintage-writing-love-letter_23-2150784419.jpg",
              imageAlt: "Still life of vintage writing of a love letter",
              href: "/inquiry"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Practice"
          title="Film Architecture"
          description="Screenwriting, concept development, and narrative analysis for filmmakers and independent producers."
          items={[
            {
              label: "01 Concept",
              title: "Development",
              description: "Original concept creation and structural world-building designed for long-form cinema and series.",
              imageSrc: "https://img.b2bpic.net/free-photo/photography-negative-background_23-2148132291.jpg",
              imageAlt: "close up of film negative strip",
              cta: {
                text: "By inquiry",
                href: "/inquiry"
              }
            },
            {
              label: "02 Script",
              title: "Screenwriting",
              description: "Full screenplay crafting, dialogue refinement, and scene-by-scene narrative architecture.",
              imageSrc: "https://img.b2bpic.net/free-photo/row-unrolled-film-strips_23-2147852290.jpg",
              imageAlt: "Row of unrolled film strips",
              cta: {
                text: "By inquiry",
                href: "/inquiry"
              }
            },
            {
              label: "03 Analysis",
              title: "Narrative Audit",
              description: "Deep structural reading, character psychological profiling, and plot pacing evaluation for active projects.",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-photo-shoot-with-young-man_23-2148547001.jpg",
              imageAlt: "Abstract photo shoot with young man",
              cta: {
                text: "By inquiry",
                href: "/inquiry"
              }
            },
            {
              label: "04 Strategy",
              title: "Consultation",
              description: "Strategic guidance for producers and directors navigating complex storylines and thematic coherence.",
              imageSrc: "https://img.b2bpic.net/free-photo/view-retro-looking-jukebox-machine_23-2151426448.jpg",
              imageAlt: "View of retro looking jukebox machine",
              cta: {
                text: "By inquiry",
                href: "/inquiry"
              }
            }
          ]}
        />
      </div>

      <div id="cta-path-lines-1" data-webild-section="CtaPathLines" data-webild-section-id="CtaPathLines-1" data-section="cta-path-lines-1">
        <CtaPathLines
          title="Creative counsel for work not yet meant to be seen."
          primaryCta={{
            text: "By inquiry.",
            href: "/inquiry"
          }}
          secondaryCta={{
            text: "Private Projects",
            href: "/projects"
          }}
        />
      </div>

      <div id="team-sweep-portraits" data-webild-section="TeamSweepPortraits" data-webild-section-id="TeamSweepPortraits-1" data-section="team-sweep-portraits">
        <TeamSweepPortraits
          label="Practice"
          title="Correspondence"
          description="Private commissions, creative collaborations, and confidential narrative consultancy across cinema, literature, and legal affairs."
          items={[
            {
              name: "Molly Carter",
              role: "Practice Director",
              imageSrc: "https://img.b2bpic.net/free-photo/redhead-young-woman-smiling-holding-wooden-frame_23-2148183398.jpg",
              imageAlt: "redhead woman holding a frame"
            },
            {
              name: "Callum Henderson",
              role: "Screenplay Analyst",
              imageSrc: "https://img.b2bpic.net/free-photo/curly-haired-man-with-brown-blouse-posing_23-2148892055.jpg",
              imageAlt: "Curly haired man with brown blouse posing"
            },
            {
              name: "Grace Okafor",
              role: "Literary Consultant",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-woman-with-book-near-bookcase_23-2147797534.jpg",
              imageAlt: "Beautiful woman with book near bookcase"
            },
            {
              name: "Ethan Walsh",
              role: "Forensic Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/blurry-portrait-shirtless-model_23-2148240003.jpg",
              imageAlt: "Blurry portrait of shirtless model "
            },
            {
              name: "Priya Patel",
              role: "Creative Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/young-smiling-asian-woman-with-wireless-earphones-sitting-coworking-office-space-with-laptop_1258-198972.jpg",
              imageAlt: "Young smiling asian woman with wireless earphones sitting in coworking office space with laptop"
            },
            {
              name: "Kevin Reid",
              role: "Archival Researcher",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-middle-aged-charismatic-man-brown-coat-dark-photo-studio_613910-14768.jpg",
              imageAlt: "Portrait of middle aged charismatic man in brown coat at dark photo studio."
            }
          ]}
        />
      </div>

      <div id="testimonial-notch-video-1" data-webild-section="TestimonialNotchVideo" data-webild-section-id="TestimonialNotchVideo-1" data-section="testimonial-notch-video-1">
        <TestimonialNotchVideo
          label="References"
          quote="They brought deep structural insight into our complex screenplay, illuminating undisclosed motives with incredible precision."
          name="Priya Patel"
          role="Filmmaker"
          company="Independent Cinema"
          avatarSrc="https://img.b2bpic.net/free-photo/woman-enjoying-book-cup-coffee_1098-1693.jpg"
          imageSrc="https://img.b2bpic.net/free-photo/education-diploma-certificate-top-view_23-2148769656.jpg"
          imageAlt="Education diploma certificate top view"
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Correspondence"
          title="Initiate a confidential inquiry"
          description="For private commissions, screenplay consultancy, and forensic narrative analysis."
          itemsTitle="Next steps"
          items={[
            "Direct review by narrative partners",
            "Confidential preliminary assessment",
            "Tailored proposal and terms"
          ]}
          note="Strict confidentiality assured"
          topics={[
            "Film & Screenwriting",
            "Literary Fiction",
            "Forensic Narrative",
            "Private Commission"
          ]}
          submitText="Send inquiry"
          labels={{
            name: "Full name",
            role: "Role or title",
            phone: "Telephone",
            email: "Email address",
            company: "Organization",
            topic: "Area of inquiry"
          }}
          placeholders={{
            name: "Your full name",
            role: "Writer, producer, or counsel",
            phone: "+44 20 7946 0912",
            email: "consult@invisiblemarket.com",
            company: "Production house or firm",
            topic: "Select domain"
          }}
          successText="Your correspondence has been received."
          sendingText="Sending..."
          errorText="Not sent, please try again."
        />
      </div>
    </>
  );
}
