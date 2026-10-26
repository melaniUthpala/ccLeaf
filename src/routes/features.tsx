import { createFileRoute } from "@tanstack/react-router";
import { EditorTools } from "@/components/site/EditorTools";
import { Workflow, Benefits } from "@/components/site/HomeSections";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/features")({ head: () => pageHead("Creative tools", "Explore ccLeaf customization, previews and creative workflow."), component: () => <main><section className="section-wrap pb-0"><h1 className="page-title">Creative freedom, without the complexity</h1></section><EditorTools /><Workflow /><Benefits /></main> });