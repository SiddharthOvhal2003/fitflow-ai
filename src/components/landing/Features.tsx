
import {
  BrainCircuit,
  Dumbbell,
  Salad,
  ChartNoAxesCombined,
  CalendarCheck,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import Reveal from "@/components/animations/Reveal";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Personalization",
    description:
      "Get fitness recommendations tailored to your goals, experience, preferences, and daily routine.",
    label: "Intelligent planning",
  },
  {
    icon: Dumbbell,
    title: "Personalized Workout Plans",
    description:
      "Generate structured workout routines with exercises, sets, reps, rest periods, and alternatives.",
    label: "Train smarter",
  },
  {
    icon: Salad,
    title: "Smart Nutrition Planning",
    description:
      "Build practical meal plans around your dietary preferences, food choices, and nutrition goals.",
    label: "Eat better",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Progress Tracking",
    description:
      "Track your workouts, body measurements, nutrition, and fitness progress over time.",
    label: "See your growth",
  },
  {
    icon: CalendarCheck,
    title: "Consistent Daily Habits",
    description:
      "Organize your fitness routine and stay focused on the habits that move you forward.",
    label: "Build consistency",
  },
  {
    icon: ShieldCheck,
    title: "Your Private Fitness Space",
    description:
      "Keep your personal fitness profile, plans, and progress within your own private account.",
    label: "Privacy first",
  },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-border/70 bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 lg:px-8 lg:pt-20 lg:pb-24">

        {/* Section introduction */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-5 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-primary hover:bg-primary/10">
              Everything you need
            </Badge>

            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Your goals. Your plan.
              <span className="block text-primary">Your progress.</span>
            </h2>

            <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
              Bring your workouts, nutrition, and fitness journey together
              with one intelligent platform.
            </p>
          </div>
        </Reveal>

        {/* Feature cards */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Reveal
                key={feature.title}
                delay={index * 0.08}
                className="h-full"
              >
                <article className="group h-full rounded-2xl border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/40 hover:bg-card/80">
                  <div className="flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-muted-foreground transition-colors duration-300 group-hover:text-primary"
                    />
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-primary">
                    {feature.label}
                  </p>

                  <h3 className="mt-2 font-heading text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
