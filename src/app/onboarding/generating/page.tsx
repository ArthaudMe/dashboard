"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface Step {
  label: string;
  result: string;
}

const steps: Step[] = [
  { label: "Scanning Slack channels...", result: "Found 24 channels" },
  { label: "Reading Notion workspace...", result: "Indexed 156 pages" },
  { label: "Identifying team members...", result: "Found 12 team members" },
  { label: "Mapping active projects...", result: "Detected 4 projects" },
  {
    label: "Building company context...",
    result: "Generated 12 context entries",
  },
];

const STEP_DURATION = 1000;
const TICK_INTERVAL = STEP_DURATION / 50;

export default function OnboardingGeneratingPage() {
  const router = useRouter();
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [stepProgress, setStepProgress] = useState(0);
  const stepRef = useRef(0);
  const tickRef = useRef(0);
  const startedRef = useRef(false);

  const allDone = completedSteps.length === steps.length;

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const interval = setInterval(() => {
      if (stepRef.current >= steps.length) {
        clearInterval(interval);
        return;
      }

      tickRef.current += 1;
      const progress = Math.min(tickRef.current * 2, 100);
      setStepProgress(progress);

      if (tickRef.current >= 50) {
        const completedIndex = stepRef.current;
        setCompletedSteps((prev) => [...prev, completedIndex]);
        setStepProgress(0);
        stepRef.current += 1;
        tickRef.current = 0;
      }
    }, TICK_INTERVAL);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // Derive the current visible step from completed count
  const visibleStepIndex = Math.min(completedSteps.length, steps.length - 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex max-w-xl flex-col items-center"
    >
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Building your context layer...
        </h1>
      </div>

      <div className="w-full space-y-4">
        <AnimatePresence mode="popLayout">
          {steps.map((step, i) => {
            const isCompleted = completedSteps.includes(i);
            const isActive = i === visibleStepIndex && !isCompleted;
            const isVisible = i <= visibleStepIndex;

            if (!isVisible) return null;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "rounded-lg border border-border p-4",
                  isCompleted && "bg-muted",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    {isCompleted ? step.result : step.label}
                  </span>
                  {isCompleted && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <div
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-primary"
                      >
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    </motion.div>
                  )}
                </div>
                {isActive && (
                  <div className="mt-3">
                    <Progress value={stepProgress} className="h-1.5" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {allDone && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Button
            size="lg"
            className="mt-10"
            onClick={() => router.push("/onboarding/connect-agents")}
          >
            Continue
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}
