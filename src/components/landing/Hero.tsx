
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Flame,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Reveal from "@/components/animations/Reveal";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 -z-10 size-[500px] rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-12 pb-20 sm:pt-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pt-20 lg:pb-24">

        {/* Hero content */}
        <div className="max-w-2xl">

          <Reveal delay={0.1}>
            <Badge className="mb-7 gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-primary hover:bg-primary/10">
              <Sparkles size={14} />
              Your personal AI fitness companion
            </Badge>
          </Reveal>

          <Reveal delay={0.2}>
            <h1 className="font-heading text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Your Fitness Journey.
              <span className="mt-2 block text-primary">
                Smarter With AI.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              Personalized workouts, smarter nutrition, and meaningful
              progress — everything you need to build a healthier,
              stronger version of yourself.
            </p>
          </Reveal>

          {/* CTA buttons */}
          <Reveal delay={0.4}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "group h-12 rounded-full px-7 text-sm font-bold transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97]",
                })}
              >
                Start Your Journey
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="#features"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-border px-7 text-sm font-semibold transition-colors duration-300 hover:border-primary/50 hover:bg-surface"
              >
                Explore Features
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>

          {/* Trust points */}
          <Reveal delay={0.5}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Check size={16} className="text-primary" />
                Personalized plans
              </span>

              <span className="flex items-center gap-2">
                <Check size={16} className="text-primary" />
                Smarter tracking
              </span>
            </div>
          </Reveal>
        </div>

        {/* Dashboard preview */}
        <Reveal delay={0.3} className="w-full">
          <div className="relative mx-auto w-full max-w-lg">
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full bg-primary/10 blur-3xl"
            />

            <Card className="relative overflow-hidden rounded-3xl border-border/80 bg-card/95 shadow-2xl shadow-black/20">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/70 px-6 py-5">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    YOUR OVERVIEW
                  </p>
                  <CardTitle className="mt-1 text-lg">
                    Today&apos;s Activity
                  </CardTitle>
                </div>

                <Badge className="border-primary/20 bg-primary/10 text-primary">
                  <span className="mr-1.5 size-1.5 rounded-full bg-primary" />
                  On track
                </Badge>
              </CardHeader>

              <CardContent className="space-y-6 p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-border bg-surface p-4">
                    <div className="flex items-center justify-between">
                      <Flame className="text-primary" size={20} />
                      <TrendingUp className="text-success" size={16} />
                    </div>

                    <p className="mt-5 text-2xl font-bold">420</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Calories burned · kcal
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border bg-surface p-4">
                    <div className="flex items-center justify-between">
                      <TrendingUp className="text-primary" size={20} />
                      <Badge variant="secondary" className="text-[10px]">
                        Daily
                      </Badge>
                    </div>

                    <p className="mt-5 text-2xl font-bold">65%</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Daily goal progress
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">
                        Weekly consistency
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Your activity this week
                      </p>
                    </div>

                    <span className="text-sm font-bold text-primary">
                      5/7 days
                    </span>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-3">
                    {[55, 80, 65, 95, 72, 40, 20].map(
                      (height, index) => (
                        <div
                          key={index}
                          className="flex flex-1 flex-col items-center gap-2"
                        >
                          <div className="flex h-24 w-full items-end overflow-hidden rounded-lg bg-secondary">
                            <div
                              className="w-full rounded-lg bg-primary"
                              style={{ height: `${height}%` }}
                            />
                          </div>

                          <span className="text-[10px] text-muted-foreground">
                            {["M", "T", "W", "T", "F", "S", "S"][index]}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Sparkles size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold">
                      Your AI coach
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Keep your momentum going. You&apos;re building a
                      stronger routine!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating activity label */}
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card p-4 shadow-xl sm:block">
              <p className="text-xs text-muted-foreground">
                Weekly activity
              </p>
              <p className="mt-1 text-xl font-bold">
                Consistency <span className="text-primary">+</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
