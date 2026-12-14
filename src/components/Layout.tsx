import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="INVISIBLE MARKET"
          navItems={[
            {
              name: "PROJECTS",
              href: "/projects"
            },
            {
              name: "ABOUT",
              href: "/about"
            },
            {
              name: "INQUIRY",
              href: "/inquiry"
            }
          ]}
        />
      </header>
      <main className="flex-grow pt-32 pb-20 flex flex-col" data-button="lime" data-card="outline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="INVISIBLE MARKET"
          note="Creative counsel for work not yet meant to be seen."
          columns={[
            {
              title: "NAVIGATION",
              links: [
                {
                  text: "PROJECTS",
                  href: "/projects"
                },
                {
                  text: "ABOUT",
                  href: "/about"
                },
                {
                  text: "INQUIRY",
                  href: "/inquiry"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "All work is undertaken in strict confidence.",
              href: "/inquiry"
            }
          ]}
          copyright="© 2026 INVISIBLE MARKET"
          legal="All rights reserved."
        />
      </footer>
    </div>
  );
}
