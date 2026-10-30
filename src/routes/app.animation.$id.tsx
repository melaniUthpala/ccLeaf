import { createFileRoute } from "@tanstack/react-router";
import { EditorPage } from "@/components/editor/EditorPage";
import { getAnimation } from "@/data/animations";
import { pageHead } from "@/lib/page-head";

// The "original" page of one animation (opened by clicking a card or "Go to original").
export const Route = createFileRoute("/app/animation/$id")({
  head: ({ params }) => pageHead(getAnimation(params.id)?.title ?? "Animation", "Customise this animation (demo preview)."),
  component: AnimationEditor,
});

function AnimationEditor() {
  const { id } = Route.useParams();
  return <EditorPage id={id} />;
}
