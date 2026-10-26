import { createFileRoute } from "@tanstack/react-router";
import { AccountForm } from "@/components/site/AccountForm";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/register")({ head: () => pageHead("Create an account", "Start exploring the ccLeaf animation website demonstration."), component: () => <AccountForm register /> });