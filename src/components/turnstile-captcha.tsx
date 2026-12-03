"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme: "dark" | "light" | "auto";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    }
  ) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function TurnstileCaptcha({
  onToken,
  locale,
}: {
  onToken: (token: string) => void;
  locale: "ru" | "en" | "kk";
}) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const copy = {
    ru: { unavailable: "{copy.unavailable}", title: "{copy.title}", label: "Подтвердите, что вы не робот" },
    en: { unavailable: "Registration verification will be available after CAPTCHA keys are configured.", title: "VANTA · Access verification", label: "Verify that you are human" },
    kk: { unavailable: "CAPTCHA кілттері бапталғаннан кейін тіркеуді тексеру қолжетімді болады.", title: "VANTA · Қолжетімділікті тексеру", label: "Робот емес екеніңізді растаңыз" },
  }[locale];
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [scriptReady, setScriptReady] = useState(false);

  useEffect(() => {
    if (!siteKey || !scriptReady || !containerRef.current || !window.turnstile) return;

    if (widgetIdRef.current) window.turnstile.remove(widgetIdRef.current);
    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      action: "register",
      theme: "dark",
      callback: onToken,
      "expired-callback": () => onToken(""),
      "error-callback": () => onToken(""),
    });

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [onToken, scriptReady, siteKey]);

  if (!siteKey) {
    return (
      <div className="border border-border/70 bg-background/50 px-3 py-3 text-xs leading-relaxed text-muted-foreground">
        Проверка регистрации будет доступна после настройки ключей CAPTCHA.
      </div>
    );
  }

  return (
    <div className="border border-border/70 bg-background/50 p-3">
      <div className="mb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
        VANTA · Проверка доступа
      </div>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />
      <div ref={containerRef} aria-label={copy.label} />
    </div>
  );
}
