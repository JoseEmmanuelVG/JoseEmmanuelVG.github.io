"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home", external: false },
  { href: "/projects", label: "Projects", external: false },
  { href: "/automation", label: "Credentials", external: false },
  { href: "/publications", label: "Publications", external: false },
  { href: "https://bonzopedia.com", label: "Blog", external: true },
  { href: "/#contact", label: "Contact", external: false },
];

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  if (href === "/projects") {
    return pathname === "/projects" || pathname.startsWith("/projects/");
  }
  return !href.startsWith("http") && href !== "/#contact" && pathname === href;
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      setIsOpen(false);
      if (isOpen) menuButtonRef.current?.focus();
    }
  }, [isOpen, pathname]);

  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  function closeMenu() {
    if (!isOpen) return;
    setIsOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <nav
        aria-label="Primary navigation"
        className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="shrink-0 rounded-md text-sm font-bold tracking-[0.12em] text-foreground"
        >
          JEVG
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-muted-surface md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="size-5"
          >
            {isOpen ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        <ul
          id="primary-navigation"
          className={`${isOpen ? "flex" : "hidden"} absolute inset-x-0 top-full z-50 mt-2 flex-col gap-1 rounded-xl border border-border bg-surface p-2 shadow-card md:static md:mt-0 md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {links.map((link) => {
            const active = !link.external && isActive(link.href, pathname);
            const className = `flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors md:w-auto ${
              active
                ? "bg-muted-surface text-foreground"
                : "text-muted-foreground hover:bg-muted-surface hover:text-foreground"
            }`;

            return (
              <li key={link.label}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Blog (opens in a new tab)"
                    onClick={closeMenu}
                    className={className}
                  >
                    {link.label}
                    <span aria-hidden="true" className="text-xs">
                      ↗
                    </span>
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMenu}
                    className={className}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
