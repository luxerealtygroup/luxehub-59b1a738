import { OrgResourceList } from '@/components/resources/OrgResourceList';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { listingBudgetNotes2027, listingBudgets2027 } from '@/lib/listingBudgets2027';

export default function ListingsResources() {
  return (
    <>
      <section aria-label="2027 Listing Marketing Budgets" className="max-w-4xl px-6 pt-6">
        <Accordion type="single" collapsible>
          <AccordionItem value="marketing-budgets" className="border-0">
            <AccordionTrigger className="gap-4 rounded-lg bg-sidebar px-4 text-gold hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&>svg]:h-5 [&>svg]:w-5">
              <span className="min-w-0 text-left">
                <span className="block font-display text-xl font-semibold">2027 Listing Marketing Budgets</span>
                <span className="mt-1 block text-sm font-normal">Agent Reference</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-0 pt-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {listingBudgets2027.map((budget) => (
                  <article key={budget.rate} className="min-w-0 overflow-hidden rounded-lg border border-gold/30 bg-card text-card-foreground">
                    <h3 className="bg-sidebar px-4 py-3 font-body text-sm font-semibold text-gold">{budget.rate} commission</h3>
                    <div className="p-4">
                      <p className="text-3xl font-semibold tabular-nums">{budget.total}</p>
                      <p className="mt-1 text-xs text-muted-foreground">of the listing commission</p>
                      <div className="my-4 h-px bg-gold" />
                      <h4 className="mb-3 font-body text-sm font-semibold">How it's spent</h4>
                      <dl className="space-y-3 text-sm">
                        {budget.spending.map((item) => (
                          <div key={item.label} className="flex items-start justify-between gap-2">
                            <dt className="min-w-0">{item.label}</dt>
                            <dd className="shrink-0 text-right font-medium tabular-nums">{item.percentage}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                ))}
              </div>
              <footer className="mt-4 space-y-2 border-t border-gold/30 pt-4 text-sm text-muted-foreground">
                {listingBudgetNotes2027.map((note) => <p key={note}>{note}</p>)}
              </footer>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
      <OrgResourceList
        category="listings"
        title="Listings Resources"
        subtitle="Materials for sellers and listing presentations."
      />
    </>
  );
}