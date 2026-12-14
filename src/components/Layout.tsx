import { useState, useEffect } from "react";
import { Outlet, useSearchParams } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";
import PasscodeGate from "@/components/PasscodeGate";

export default function Layout() {
  const [searchParams] = useSearchParams();
  const forceLock = searchParams.has("lock");

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    if (forceLock) {
      sessionStorage.removeItem("webild_passcode_unlocked");
      return false;
    }
    return sessionStorage.getItem("webild_passcode_unlocked") === "true";
  });

  useEffect(() => {
    if (forceLock) {
      sessionStorage.removeItem("webild_passcode_unlocked");
      setIsUnlocked(false);
    }
  }, [forceLock]);

  const handleUnlock = () => {
    setIsUnlocked(true);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("webild_passcode_unlocked", "true");
    }
  };

  if (!isUnlocked) {
    return <PasscodeGate onUnlock={handleUnlock} brandName="The Invisible Market" />;
  }

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="The Invisible Market"
          navItems={[
            {
              name: "Film",
              href: "#platform"
            },
            {
              name: "Literature",
              href: "#gallery-notch-cases"
            },
            {
              name: "Forensic Narrative",
              href: "#cta-path-lines-1"
            },
            {
              name: "Selected Works",
              href: "#testimonial-notch-video-1"
            },
            {
              name: "Correspondence",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Inquire",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Selected Works",
            href: "#testimonial-notch-video-1"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="outline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="The Invisible Market"
          note="Independent writing and narrative consultancy across film, literature, and forensic narrative architecture."
          columns={[
            {
              title: "Practice",
              links: [
                {
                  text: "Film Consultancy",
                  href: "#platform"
                },
                {
                  text: "Literature & IP",
                  href: "#gallery-notch-cases"
                },
                {
                  text: "Forensic Narrative",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Index",
              links: [
                {
                  text: "Correspondence",
                  href: "#team-sweep-portraits"
                },
                {
                  text: "Selected Works",
                  href: "#testimonial-notch-video-1"
                },
                {
                  text: "Contact",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Email Enquiry",
              href: "mailto:consult@invisiblemarket.com"
            },
            {
              text: "Archive",
              href: "#"
            }
          ]}
          copyright="© 2026 The Invisible Market"
          legal="Confidentiality & Terms"
        />
      </footer>
    </div>
  );
}
