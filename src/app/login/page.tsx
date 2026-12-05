"use client";

import { useCallback, useState } from "react";
import { TurnstileCaptcha } from "@/components/turnstile-captcha";
import { useRouter } from "next/navigation";
import { useLocale } from "@/lib/locale-context";
import { dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default function LoginPage() {
  const { locale, t } = useLocale();
  const d = dict(locale);
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const handleCaptchaToken = useCallback((token: string) => setCaptchaToken(token), []);

  const errors: Record<string, Record<Locale, string>> = {
    "username-taken": { ru: "Имя уже занято", en: "Username taken", kk: "Атау алынған" },
    "invalid-credentials": {
      ru: "Неверный логин или пароль",
      en: "Wrong login or password",
      kk: "Логин немесе құпиясөз қате",
    },
    "captcha-required": {
      ru: "Не удалось подтвердить проверку. Повторите CAPTCHA или попробуйте позже.",
      en: "Verification failed. Please retry the CAPTCHA or try again later.",
      kk: "Тексеруден өту мүмкін болмады. CAPTCHA-ны қайталаңыз немесе кейінірек көріңіз.",
    },
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "register" ? { username, password, captchaToken } : { username, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(errors[data?.error]?.[locale] ?? t.error);
        return;
      }
      router.push("/profile");
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  const inputCls =
    "h-10 w-full border border-input bg-card/60 px-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring";

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="corner-frame border border-border bg-card/40 p-8">
        <h1 className="font-display text-xl font-semibold tracking-wide">
          {mode === "login" ? t.signIn : t.signUp}
        </h1>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          DARK ATLAS · {d.brandTagline}
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {t.username}
            </label>
            <input
              className={inputCls}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              minLength={3}
              maxLength={32}
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {t.password}
            </label>
            <input
              className={inputCls}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              required
              minLength={6}
            />
          </div>

          {error && (
            <p className="border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error}
            </p>
          )}

          {mode === "register" && <TurnstileCaptcha onToken={handleCaptchaToken} locale={locale} />}

          <button
            type="submit"
            disabled={busy || (mode === "register" && Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) && !captchaToken)}
            className="h-10 w-full border border-primary/50 bg-primary/15 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-primary/25 disabled:opacity-50"
          >
            {busy ? t.loading : mode === "login" ? t.signIn : t.signUp}
          </button>
        </form>

        <div className="mt-6 border-t border-border/60 pt-5">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
            {locale === "en" ? "Other sign-in methods" : locale === "kk" ? "Басқа кіру тәсілдері" : "Другие способы входа"}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {["Apple ID", "Google", "Telegram", "Яндекс ID"].map((provider) => (
              <button key={provider} type="button" disabled aria-disabled="true" title={locale === "en" ? "Provider integration is not configured yet" : locale === "kk" ? "Провайдер әлі қосылмаған" : "Интеграция провайдера ещё не настроена"} className="flex h-11 items-center justify-between border border-border/60 bg-background/30 px-3 text-xs text-muted-foreground opacity-60">
                <span>{provider}</span>
                <span className="font-mono text-[8px] uppercase tracking-[0.1em]">{locale === "en" ? "Soon" : locale === "kk" ? "Кейін" : "Скоро"}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError(null);
          }}
          className="mt-4 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {mode === "login" ? t.signUp : t.signIn}
        </button>
      </div>
    </div>
  );
}
