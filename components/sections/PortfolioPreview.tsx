import Link from "next/link";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StoryCard } from "@/components/shared/StoryCard";
import { buttonVariants } from "@/components/ui/button";
import { categoryOrder, getVisibleStories, storiesIntro } from "@/lib/data/stories";
import { cn } from "@/lib/utils";

export function PortfolioPreview() {
  const visible = getVisibleStories();
  // One representative entry per category, real implementations first.
  const picks = categoryOrder
    .map((category) => visible.find((story) => story.category === category))
    .filter((story): story is NonNullable<typeof story> => Boolean(story));

  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={storiesIntro.eyebrow}
            title={storiesIntro.headline}
            description={storiesIntro.description}
          />
          <Link href={storiesIntro.cta.href} className={cn(buttonVariants({ variant: "secondary" }), "shrink-0")}>
            {storiesIntro.cta.label}
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {picks.map((story, index) => (
            <ScrollReveal as="li" key={story.slug} delay={index * 80} className="h-full">
              <StoryCard story={story} />
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
