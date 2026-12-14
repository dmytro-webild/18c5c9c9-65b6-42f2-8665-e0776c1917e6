import { Outlet, useLocation } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className={`relative isolate min-h-svh flex flex-col bg-background text-foreground ${isHome ? "h-svh overflow-hidden" : ""}`} data-button="lime" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Invisible Market"
          navItems={[
            {
              name: "PROJECTS",
              href: "/projects"
            },
            {
              name: "INQUIRY",
              href: "/inquiry"
            },
            {
              name: "ABOUT",
              href: "/about"
            }
          ]}
        />
      </header>
      <main className={`flex-grow ${isHome ? "h-full overflow-hidden" : ""}`} data-button="lime" data-card="outline" data-pattern="none">
        <Outlet />
      </main>
      {!isHome && (
        <footer data-webild-section="Footer" data-section="footer">
          <FooterNotchReveal
            brand="Invisible Market"
            note="Taste over credentials. Discretion over visibility."
            columns={[
              {
                title: "Archive",
                links: [
                  {
                    text: "Projects",
                    href: "/projects"
                  },
                  {
                    text: "Inquiry",
                    href: "/inquiry"
                  },
                  {
                    text: "About",
                    href: "/about"
                  }
                ]
              }
            ]}
            copyright="© 2026 Invisible Market. All work undertaken in strict confidence."
            legal="Taste over credentials. Discretion over visibility."
          />
        </footer>
      )}
    </div>
  );
}
