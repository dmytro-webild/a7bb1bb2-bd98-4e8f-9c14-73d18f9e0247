import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="AllSync Cleaning"
          logoSrc="https://storage.googleapis.com/webild/users/user_3N76dXimA7y7FvcDYn3K6WeVKeJ/uploaded-1796587138473-c42e1440.png"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Features",
              href: "#product"
            },
            {
              name: "Workflows",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Customers",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Start free trial ",
            href: "#statement-dark-panel-board-1"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="AllSync Cleaning"
          logoSrc="https://storage.googleapis.com/webild/users/user_3N76dXimA7y7FvcDYn3K6WeVKeJ/uploaded-1796587138473-c42e1440.png"
          wordmark="AllSync Cleaning."
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Operations Hub",
                  href: "#product"
                },
                {
                  text: "Workflow Suite",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Client Case Studies",
                  href: "#customers"
                },
                {
                  text: "Platform FAQ",
                  href: "#faq-tray-accordion-1"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About AllSync Cleaning",
                  href: "#about"
                },
                {
                  text: "Platform Overview",
                  href: "#home"
                },
                {
                  text: "Book a Demo",
                  href: "#statement-dark-panel-board-1"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Onboarding Guide",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Operations Software",
                  href: "#product"
                },
                {
                  text: "Workflow Modules",
                  href: "#gallery-tilt-cards"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "",
                  href: ""
                },
                {
                  text: "100 Tech Fleet Way, Austin, TX",
                  href: "#"
                },
                {
                  text: "Mon-Fri 8am - 6pm CST",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 AllSync Cleaning. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
