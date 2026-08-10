import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type AccordionEntry = {
  question: string;
  answer: string;
};

export function AccordionSection({
  eyebrow,
  title,
  groups,
  className,
}: {
  eyebrow?: string;
  title: string;
  groups: { label: string; items: AccordionEntry[] }[];
  className?: string;
}) {
  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {eyebrow ? (
            <p className="l-label mb-4 text-muted-foreground">{eyebrow}</p>
          ) : null}
          <h2 className="l-display-3 font-heading font-medium text-balance">
            {title}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
          {groups.map((group, gi) => (
            <div key={group.label}>
              <Reveal delay={gi * 0.05}>
                <h3 className="l-label mb-6 text-muted-foreground">
                  {group.label}
                </h3>
              </Reveal>
              <Accordion className="border-t border-border/60">
                {group.items.map((item) => (
                  <AccordionItem
                    key={item.question}
                    value={item.question}
                    className="border-b border-border/60"
                  >
                    <AccordionTrigger className="py-5 text-lg font-heading font-medium">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
