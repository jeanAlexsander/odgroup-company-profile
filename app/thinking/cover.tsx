import type { Story } from "./stories";
import "./cover.css";

export function Cover({ story }: { story: Story }) {
  return (
    <div aria-hidden className="story-cover" data-cover={story.slug}>
      <span>{story.mark}</span>
    </div>
  );
}
