
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import Reveal from "@/components/animations/Reveal";

export default function FinalCTA() {
  return (
    <section className="px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-20">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-primary/20 bg-card px-6 py-14 text-center sm:px-12 lg:py-16">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--primary)/12%,transparent_65%)]"
          />

          <div className="relative mx-auto max-w-2xl">

            {/* Animated icon */}
            <div className="group mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles
                size={27}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <h2 className="mt-7 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Your next chapter
              <span className="text-primary"> starts today.</span>
            </h2>

            <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
              Take the first step towards a healthier routine with
              personalized fitness and nutrition planning.
            </p>

            {/* CTA button */}
            <Link
              href="/register"
              className={buttonVariants({
                size: "lg",
                className:
                  "mt-9 h-12 rounded-full px-8 font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]",
              })}
            >
              Create Your Account
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <p className="mt-4 text-xs text-muted-foreground">
              Start building a routine that works for you.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
