import type { Locale } from "../translations";

export type Run = { text: string; bold?: boolean; italic?: boolean; mark?: boolean };
export type Block =
  | { type: "p" | "highlight" | "quote" | "bullet"; runs: Run[] }
  | { type: "contrast"; before: string; after: string };

export type StoryCardData = {
  id: number;
  slug: string;                 // from the title in that language
  title: string;
  summary: string;              // story_translations.description
  message: string;              // [[pocket]] @@…@@
  lessonTitle: string;          // title of the first lesson
  book: string;                 // book title in that language
  author: string;
  image?: string;               // showcase stories only: "/stories/NN.webp"
};

export type StoryData = StoryCardData & {
  year: string;
  topic: string;                // category key
  topicName: string;            // category name in that language
  lessonBody: Run[];            // body of the first lesson
  moreLessons: string[];        // titles only of the other lessons
  blocks: Block[];              // [[open]] + [[story]]
  urls: Record<Locale, string>; // full path in all four languages
};

export type LocaleIndex = {
  topics: { key: string; name: string; stories: StoryCardData[] }[];   // in categories.id order; stories in id order
  slugs: Record<string, string>;                                       // story id → slug
};
