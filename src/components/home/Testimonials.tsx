import { BadgeCheck } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Rating } from "@/components/ui/Rating";
import { Reveal } from "@/components/ui/Reveal";
import { REVIEWS } from "@/data/reviews";

export function Testimonials() {
  const featured = REVIEWS.slice(0, 6);
  return (
    <Section bordered>
      <SectionHeading
        eyebrow="Loved by 1,200+ homeowners"
        title="Don't take our word for it"
        description="Verified reviews from real installs across the country."
        align="center"
      />
      <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {featured.map((review, i) => (
          <Reveal key={review.id} delay={(i % 3) * 0.08}>
            <figure className="mb-6 break-inside-avoid rounded-md border border-line bg-surface p-6">
              <Rating value={review.rating} showValue={false} />
              <blockquote className="mt-4">
                <p className="font-semibold leading-snug">{review.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {review.body}
                </p>
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-2 text-sm">
                <span className="font-medium">{review.author}</span>
                <span className="text-faint">- {review.location}</span>
                {review.verified && (
                  <BadgeCheck width={15} height={15} className="ml-auto text-accent" />
                )}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
