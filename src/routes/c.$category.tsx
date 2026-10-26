import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { categories } from "@/data/content";
import { Button } from "@/components/ui/button";
import { Catalog } from "@/components/site/Catalog";
import { Workflow } from "@/components/site/HomeSections";
import { FAQSection } from "@/components/site/FAQSection";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/c/$category")({ loader: ({params}) => {const category=categories.find(c => c.slug === params.category);if(!category) throw notFound();return category;}, head: ({loaderData}) => pageHead(loaderData ? `${loaderData.title} motion graphics` : "Category unavailable", loaderData?.text ?? "Explore the ccLeaf animation catalog."), component: Category });
function Category(){const c=Route.useLoaderData();return <main><section className="section-wrap"><p className="eyebrow text-lime">Made for your niche</p><h1 className="page-title mt-4">{c.title} motion graphics</h1><p className="mt-4 max-w-xl text-muted-foreground">{c.text}</p><Button asChild className="mt-6"><Link to="/discover">Browse animations</Link></Button><img src={c.img} alt={c.title} width={1024} height={672} className="mt-10 aspect-[2/1] w-full rounded-lg object-cover" /></section><Catalog /><Workflow /><FAQSection /></main>;}