"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NAV_LINKS } from "@/lib/site";
import { useCart, cartCount } from "@/store/cart";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { SearchDialog } from "@/components/layout/SearchDialog";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const lines = useCart((s) => s.lines);
  const openCart = useCart((s) => s.open);
  const [mounted, setMounted] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const menuRef = useFocusTrap<HTMLDivElement>(mobileOpen, closeMobile);

  useEffect(() => {
    // Persisted cart is rehydrated only on the client (store uses
    // skipHydration) to guarantee the first render matches the server.
    useCart.persist.rehydrate();
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const count = mounted ? cartCount(lines) : 0;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-canvas/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container-tf flex h-16 items-center justify-between md:h-20">
        <Link href="/" aria-label="THINK FORTE home" className="shrink-0">
          <Logo variant="wordmark" />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-underline text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search finishes"
            className="flex h-10 w-10 items-center justify-center rounded-xs text-muted transition-colors hover:bg-elevated hover:text-fg"
          >
            <Search width={18} height={18} />
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label="Open cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-xs text-fg transition-colors hover:bg-elevated"
          >
            <ShoppingBag width={19} height={19} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[0.6rem] font-bold text-canvas">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-xs text-fg transition-colors hover:bg-elevated lg:hidden"
          >
            <Menu width={20} height={20} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/70 transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className={cn(
            "absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-surface transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <Logo variant="mark" className="h-7 w-7" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-xs text-fg hover:bg-elevated"
            >
              <X width={20} height={20} />
            </button>
          </div>
          <nav className="flex flex-col px-5 py-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-line py-4 text-sm font-semibold uppercase tracking-[0.14em] text-fg"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto px-5 py-6 text-xs text-faint">
            Free UK delivery over £250 - 15-year warranty
          </div>
        </div>
      </div>

      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </header>
  );
}
