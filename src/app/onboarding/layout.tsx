"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const steps = [
  { path: "/onboarding", label: "Connect" },
  { path: "/onboarding/generating", label: "Generate" },
  { path: "/onboarding/connect-agents", label: "Agents" },
];

function getStepIndex(pathname: string): number {
  if (pathname === "/onboarding") return 0;
  if (pathname === "/onboarding/generating") return 1;
  if (pathname === "/onboarding/connect-agents") return 2;
  return 0;
}

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentStep = getStepIndex(pathname);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="mb-10 flex flex-col items-center gap-6">
        <span
          className="text-2xl font-bold text-primary"
        >
          mio
        </span>
        <div className="flex items-center gap-2">
          {steps.map((step, i) => (
            <div
              key={step.path}
              className={cn(
                "h-2 w-2 rounded-full transition-colors duration-300",
                i <= currentStep
                  ? "bg-primary"
                  : "bg-border",
              )}
            />
          ))}
        </div>
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
}
