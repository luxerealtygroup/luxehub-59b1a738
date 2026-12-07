interface ListingMarketingBudget {
  rate: string;
  total: string;
  spending: readonly { label: string; percentage: string }[];
}

export const listingBudgets2027: readonly ListingMarketingBudget[] = [
  {
    rate: '2%',
    total: '2.8%',
    spending: [{ label: 'Photos', percentage: '2.8%' }],
  },
  {
    rate: '2.25%',
    total: '4.8%',
    spending: [
      { label: 'Photos', percentage: '4.1%' },
      { label: 'Meta ads', percentage: '0.7%' },
    ],
  },
  {
    rate: '2.5%',
    total: '6.5%',
    spending: [
      { label: 'Photos', percentage: '3.7%' },
      { label: 'Meta ads', percentage: '1.3%' },
      { label: 'Cleaning + staging consult', percentage: '1.6%' },
    ],
  },
  {
    rate: '3%',
    total: '11.7%',
    spending: [
      { label: 'Photos', percentage: '4.6%' },
      { label: 'Cleaning, staging + moving', percentage: '4.5%' },
      { label: 'Extras (incl. ads)', percentage: '2.6%' },
    ],
  },
];

export const listingBudgetNotes2027 = [
  "How to use: Listing commission to LUXE × the percentage = that listing's marketing budget.",
  'Example: a 2.5% listing earning $20,000 commission gets 6.5% = $1,306 for marketing.',
  'Percentages apply to any sale price. Pick the column that matches the commission rate on your listing.',
] as const;