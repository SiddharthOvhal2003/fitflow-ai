
import {
  UserRound,
  Sparkles,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import Reveal from "@/components/animations/Reveal";

const steps = [
  {
    number: "01",
    icon: UserRound,
    title: "Build your profile",
    description:
      "Tell FitFlow about your fitness goals, experience, training preferences, and dietary requirements.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Get your personalized plan",
    description:
      "Use AI to generate a workout and nutrition plan that fits your goals and everyday lifestyle.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Track your progress",
    description:
      "Record your workouts, monitor your nutrition, and understand how your fitness journey is progressing.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 lg:px-8 lg:pt-20 lg:pb-24">

        {/* Section introduction */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-5 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-primary hover:bg-primary/10">
              Simple by design
            </Badge>

            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Start your journey in
              <span className="text-primary"> three steps.</span>
            </h2>

            <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
              A simple approach to making fitness planning and progress
              tracking part of your everyday life.
            </p>
          </div>
        </Reveal>

        {/* Steps */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.number}
                delay={index * 0.12}
                className="h-full"
              >
                <article className="relative h-full">
                  <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-8 transition-colors duration-300 hover:border-primary/40 hover:bg-card/80">

                    <div className="flex items-center justify-between">
                      <span className="font-heading text-4xl font-extrabold text-primary/30">
                        {step.number}
                      </span>

                      <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105">
                        <Icon size={23} />
                      </div>
                    </div>

                    <h3 className="mt-8 font-heading text-xl font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>

                  {index !== steps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute -right-6 top-1/2 z-10 hidden -translate-y-1/2 text-primary lg:block"
                      size={24}
                    />
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
