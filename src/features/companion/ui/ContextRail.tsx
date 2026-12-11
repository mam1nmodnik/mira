import type { NewsItem, Mood, Story } from "../model/types";
import { MoodCard } from "./MoodCard";
import { NewsPanel } from "./NewsPanel";
import { StoryPreview } from "./StoryPreview";

type ContextRailProps = {
  mood: Mood;
  moodReason: string;
  latestStory?: Story;
  news: NewsItem[];
  newsLoading: boolean;
  newsFailure: boolean;
  newsMessage: string;
  onShowStories: () => void;
  onRefreshNews: () => void;
  onDiscussNews: (item: NewsItem) => void;
};

export function ContextRail(props: ContextRailProps) {
  return (
    <aside className="context-rail">
      <MoodCard mood={props.mood} reason={props.moodReason} />
      <StoryPreview story={props.latestStory} onShowStories={props.onShowStories} />
      <NewsPanel news={props.news} isLoading={props.newsLoading} hasError={props.newsFailure} status={props.newsMessage} onRefresh={props.onRefreshNews} onDiscuss={props.onDiscussNews} />
    </aside>
  );
}
