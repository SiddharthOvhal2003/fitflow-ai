
import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const navigationLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl transition-colors duration-300">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-105">
            <Dumbbell
              size={22}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:rotate-[-12deg]"
            />
          </span>

          <span className="font-heading text-xl font-extrabold tracking-tight">
            FitFlow<span className="text-primary"> AI</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group relative py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              {link.label}

              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </div>

        {/* Authentication actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm font-semibold text-foreground transition-colors duration-300 hover:text-primary sm:inline-flex"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className={buttonVariants({
              size: "lg",
              className:
                "h-10 rounded-full px-5 font-semibold transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97]",
            })}
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
}
