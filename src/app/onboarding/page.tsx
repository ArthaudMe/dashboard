"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MessageSquare, FileText, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type ConnectionState = "idle" | "connecting" | "connected";

interface IntegrationCardProps {
  icon: React.ReactNode;
  name: string;
  description: string;
  state: ConnectionState;
  onConnect: () => void;
}

function IntegrationCard({
  icon,
  name,
  description,
  state,
  onConnect,
}: IntegrationCardProps) {
  return (
    <Card className="flex-1">
      <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-muted">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {description}
          </p>
        </div>
        {state === "connected" ? (
          <div className="flex h-10 items-center gap-2 text-sm font-medium text-primary">
            <Check className="h-4 w-4" />
            Connected
          </div>
        ) : (
          <Button
            variant="outline"
            onClick={onConnect}
            disabled={state === "connecting"}
            className="w-full"
          >
            {state === "connecting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Connecting...
              </>
            ) : (
              "Connect"
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export default function OnboardingConnectPage() {
  const router = useRouter();
  const [slackState, setSlackState] = useState<ConnectionState>("idle");
  const [notionState, setNotionState] = useState<ConnectionState>("idle");

  const bothConnected = slackState === "connected" && notionState === "connected";

  function handleConnect(
    setState: (s: ConnectionState) => void,
  ) {
    setState("connecting");
    setTimeout(() => {
      setState("connected");
    }, 1500);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex max-w-2xl flex-col items-center"
    >
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Set up your company&apos;s context layer
        </h1>
        <p className="mt-3 text-muted-foreground">
          Connect your tools and Mio will build a living knowledge base of your
          company.
        </p>
      </div>

      <div className="flex w-full gap-4">
        <IntegrationCard
          icon={<MessageSquare className="h-6 w-6 text-foreground" />}
          name="Slack"
          description="Import messages, channels, and team conversations"
          state={slackState}
          onConnect={() => handleConnect(setSlackState)}
        />
        <IntegrationCard
          icon={<FileText className="h-6 w-6 text-foreground" />}
          name="Notion"
          description="Import pages, databases, and workspace documents"
          state={notionState}
          onConnect={() => handleConnect(setNotionState)}
        />
      </div>

      <Button
        size="lg"
        className="mt-10"
        disabled={!bothConnected}
        onClick={() => router.push("/onboarding/generating")}
      >
        Continue
      </Button>
    </motion.div>
  );
}
