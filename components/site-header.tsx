"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect } from "react";
import { ui } from "@/content/ui";
import type { Theme } from "@/lib/prefs";
import { usePrefs } from "./prefs-provider";

const themes: { id: Theme; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

const links = [
  { href: "/", key: "services" as const, hint: "Lessons", mark: "learn" },
  { href: "/lab", key: "lab" as const, hint: "Labs", mark: "practice" },
  { href: "/tutor", key: "tutor" as const, hint: "Tutor", mark: "ask" },
];

export function SiteHeader() {
  const { prefs, setTheme } = usePrefs();

  return (
    <header className="site-header">
      <div className="nav-bar">
        <Link href="/" className="brand-logo" aria-label="redShift, home">
          {/* Brand artwork supplied for the header. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/redshift-logo.png" alt="" />
        </Link>
        <Suspense fallback={<PrimaryLinks />}>
          <PrimaryNav />
        </Suspense>
        <div className="header-controls">
          <ControlGroup label="Theme">
            {themes.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={prefs.theme === item.id}
                onClick={() => setTheme(item.id)}
              >
                {item.label}
              </button>
            ))}
          </ControlGroup>
        </div>
      </div>
    </header>
  );
}

const labRoutes = ["/lab/iam", "/lab/s3", "/lab/glue", "/lab/project"];

function PrimaryNav() {
  const path = usePathname();
  const router = useRouter();
  const current = path.startsWith("/lab") ? "lab" : path.startsWith("/tutor") ? "tutor" : "services";

  useEffect(() => {
    for (const href of labRoutes) {
      router.prefetch(href, { kind: "full" });
    }
  }, [router]);

  return <PrimaryLinks current={current} />;
}

function PrimaryLinks({ current = "services" }: { current?: "services" | "lab" | "tutor" }) {
  return (
    <nav className="primary-nav" aria-label="Primary">
      {links.map((item) => (
        <Link key={item.key} href={item.href} aria-current={current === item.key ? "page" : undefined}>
          <NavMark kind={item.mark} />
          <span>
            <strong>{ui.nav[item.key]}</strong>
            <small>{item.hint}</small>
          </span>
        </Link>
      ))}
    </nav>
  );
}

function NavMark({ kind }: { kind: string }) {
  if (kind === "practice") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M13 4 H19 L18 14 H22 L12 28 L14 16 H10 Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "ask") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M6 8 H26 V20 H16 L10 26 V20 H6 Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="12" cy="14" r="1.2" fill="currentColor" />
        <circle cx="16" cy="14" r="1.2" fill="currentColor" />
        <circle cx="20" cy="14" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M6 12 L16 6 L26 12 V14 H6 Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8 14 V24 H24 V14" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13 24 V18 H19 V24" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function ControlGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="control-group">
      <span className="control-label">{label}</span>
      <div className="pill-track">{children}</div>
    </div>
  );
}
