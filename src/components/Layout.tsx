import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="SIRIUS STAR GROUP"
          navItems={[
            {
              name: "О холдинге",
              href: "#about"
            },
            {
              name: "Направления",
              href: "#services"
            },
            {
              name: "Проекты",
              href: "#gallery"
            },
            {
              name: "Этапы работы",
              href: "#process"
            },
            {
              name: "Контакты",
              href: "#contact"
            }
          ]}
          contact={{
            text: "+7 778 007 77 88",
            href: "tel:+77780077788"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="SIRIUS STAR GROUP"
          links={[
            {
              text: "Политика конфиденциальности",
              href: "#"
            },
            {
              text: "Контакты",
              href: "#contact"
            }
          ]}
          tagline="Маркетинговый и ивент-холдинг полного цикла в Казахстане с 2007 года."
          copyright="© 2026 ТОО «SIRIUS STAR GROUP». БИН 250740025912."
        />
      </footer>
    </div>
  );
}
