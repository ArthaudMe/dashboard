"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Loader2, Sparkles, Zap, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface AgentOption {
  id: string;
  name: string;
  description: string;
  detail: string;
  icon: React.ReactNode;
}

const agents: AgentOption[] = [
  {
    id: "claude",
    name: "Claude",
    description: "Anthropic's AI assistant",
    detail:
      "Claude will automatically know about your team, projects, and decisions — no copy-pasting context into every conversation.",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    description: "OpenAI's AI assistant",
    detail:
      "ChatGPT gets live access to your company knowledge base, so it can answer questions about your team and projects accurately.",
    icon: <Zap className="h-5 w-5" />,
  },
];

export default function OnboardingConnectAgentsPage() {
  const router = useRouter();
  const [connected, setConnected] = useState<Record<string, boolean>>({});
  const [connecting, setConnecting] = useState<string | null>(null);

  function handleConnect(id: string) {
    setConnecting(id);
    setTimeout(() => {
      setConnecting(null);
      setConnected((prev) => ({ ...prev, [id]: true }));
    }, 1500);
  }

  const anyConnected = Object.values(connected).some(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex max-w-2xl flex-col items-center"
    >
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Give your AI tools company context
        </h1>
        <p className="mt-3 text-muted-foreground">
          Connect the AI tools your team already uses. They&apos;ll
          automatically have access to your company&apos;s knowledge.
        </p>
      </div>

      <div className="w-full space-y-4">
        {agents.map((agent) => {
          const isConnected = connected[agent.id];
          const isConnecting = connecting === agent.id;

          return (
            <Card key={agent.id} className={cn(isConnected && "border-primary/40 bg-accent")}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                      isConnected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    )}
                  >
                    {isConnected ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      agent.icon
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{agent.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {agent.description}
                        </p>
                      </div>
                      {isConnected ? (
                        <span className="flex items-center gap-1.5 text-sm font-medium text-primary">
                          <Check className="h-4 w-4" />
                          Connected
                        </span>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={isConnecting}
                          onClick={() => handleConnect(agent.id)}
                        >
                          {isConnecting ? (
                            <>
                              <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                              Connecting...
                            </>
                          ) : (
                            "Connect"
                          )}
                        </Button>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {agent.detail}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3">
        <Button
          size="lg"
          onClick={() => router.push("/dashboard/feed")}
        >
          Go to Dashboard
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        {!anyConnected && (
          <button
            onClick={() => router.push("/dashboard/feed")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Skip for now
          </button>
        )}
      </div>
    </motion.div>
  );
}
