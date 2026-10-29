import { createFileRoute, redirect } from "@tanstack/react-router";
import { AppShell } from "@/components/app/AppShell";
import { getUser } from "@/lib/auth";

// Layout for every /app/* page. Needs the demo login (localStorage "ccleaf-user").
export const Route = createFileRoute("/app")({
  beforeLoad: () => {
    // localStorage only exists in the browser; AppShell checks again after hydration
    if (typeof window !== "undefined" && !getUser()) throw redirect({ to: "/login" });
  },
  component: AppShell,
});
