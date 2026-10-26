import { createFileRoute } from "@tanstack/react-router";
import { AccountForm } from "@/components/site/AccountForm";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/login")({ head: () => pageHead("Log in", "ccLeaf account sign-in screen demonstration."), component: AccountForm });