import Link from "next/link";
import { Crosshair } from "lucide-react";
import { AuthMenu } from "@/components/auth-menu";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileNav } from "@/components/mobile-nav";
import { dict } from "@/lib/i18n";
import { normalizeLocale } from "@/lib/i18n";
import { cookies } from "next/headers";

export async function SiteHeader() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const nav = dict(locale).nav;
  const brand = dict(locale).brandTagline;

  const links = [
    { href: "/atlas", label: nav.atlas },
    { href: "/investigations", label: nav.investigations },
    { href: "/archive", label: nav.archive },
    { href: "/graph", label: nav.graph },
    { href: "/forum", label: nav.community },
    { href: "/ai", label: nav.ai },
    { href: "/sources", label: nav.sources },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[hsl(222_23%_5%_/_0.9)] shadow-[0_10px_40px_hsl(225_50%_2%_/_0.22)] backdrop-blur-2xl supports-[backdrop-filter]:bg-[hsl(224_24%_4%_/_0.76)]">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="DARK ATLAS">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-primary/45 bg-gradient-to-br from-primary/20 to-sky-300/[0.06] text-primary shadow-[0_0_24px_hsl(350_70%_45%_/_0.12)] transition-colors group-hover:border-primary/75 group-hover:bg-primary/20">
            <Crosshair className="h-4.5 w-4.5" strokeWidth={1.5} />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[15px] font-semibold tracking-[0.24em] text-foreground">
              DARK ATLAS
            </span>
            <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.28em] text-muted-foreground">
              {brand}
            </span>
          </span>
        </Link>

        <nav className="ml-5 hidden items-center gap-1 rounded-sm border border-white/[0.07] bg-black/20 p-1 lg:flex" aria-label={locale === "en" ? "Main navigation" : locale === "kk" ? "Негізгі навигация" : "Основная навигация"}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-sm px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher />
          <AuthMenu />
          <MobileNav links={links} moreLabel={locale === "en" ? "More" : locale === "kk" ? "Тағы" : "Ещё"} closeLabel={locale === "en" ? "Close" : locale === "kk" ? "Жабу" : "Закрыть"} navigationLabel={locale === "en" ? "Additional navigation" : locale === "kk" ? "Қосымша навигация" : "Дополнительная навигация"} />
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-sky-200/40 to-primary/30 to-transparent" />
    </header>
  );
}
