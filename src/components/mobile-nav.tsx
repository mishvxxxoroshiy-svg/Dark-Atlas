"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { LOCALES } from "@/lib/i18n";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Archive,
  Compass,
  FileSearch,
  Menu,
  Network,
  X,
} from "lucide-react";

type NavLink = { href: string; label: string };

const PRIMARY = [
  { href: "/atlas", Icon: Compass },
  { href: "/investigations", Icon: FileSearch },
  { href: "/archive", Icon: Archive },
  { href: "/graph", Icon: Network },
] as const;

export function MobileNav({ links, moreLabel, closeLabel, navigationLabel }: { links: NavLink[]; moreLabel: string; closeLabel: string; navigationLabel: string }) {
  const { locale, setLocale } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const primaryLinks = PRIMARY.map((item) => ({
    ...item,
    label: links.find((link) => link.href === item.href)?.label ?? item.href,
  }));
  const secondaryLinks = links.filter(
    (link) => !PRIMARY.some((item) => item.href === link.href)
  );

  return (
    <>
      {open && (
        <>
          <button
            type="button"
            aria-label={closeLabel}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px] lg:hidden"
            onClick={() => setOpen(false)}
          />
          <nav
            aria-label={navigationLabel}
            className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-[70] rounded-xl border border-border bg-card/95 p-2 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-border/70 px-2 pb-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">{locale === "en" ? "Language" : locale === "kk" ? "Тіл" : "Язык"}</span>
              <div className="flex items-center gap-1" role="group" aria-label={locale === "en" ? "Language" : locale === "kk" ? "Тіл" : "Язык"}>
                {LOCALES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLocale(item.id)}
                    aria-pressed={locale === item.id}
                    className={`min-h-9 min-w-10 border px-2 font-mono text-[10px] tracking-[0.12em] transition-colors ${locale === item.id ? "border-primary/40 bg-primary/15 text-foreground" : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                  >
                    {item.short}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1">
              {secondaryLinks.map((link) => {
                const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center border border-transparent px-3 text-xs transition-colors ${active ? "border-primary/30 bg-primary/10 text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        </>
      )}

      <nav
        aria-label={locale === "en" ? "Primary mobile navigation" : locale === "kk" ? "Негізгі мобильді навигация" : "Основная мобильная навигация"}
        className="fixed inset-x-0 bottom-0 z-[65] border-t border-border/80 bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_36px_rgba(0,0,0,0.22)] backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid h-14 max-w-xl grid-cols-5">
          {primaryLinks.map(({ href, label, Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 text-[9px] transition-colors ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                {active && <span className="absolute inset-x-3 top-0 h-px bg-primary" />}
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2 : 1.6} />
                <span className="max-w-full truncate px-1">{label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? closeLabel : moreLabel}
            className={`flex flex-col items-center justify-center gap-1 text-[9px] transition-colors ${open ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            <span>{open ? closeLabel : moreLabel}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
