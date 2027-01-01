import { NEWCASTLE_DIGEST } from '@/lib/business';

/**
 * FAQ copy for /services/local-advertising.
 * Grounded in FAQ, business.ts and existing service/package copy.
 */
export const LOCAL_ADVERTISING_FAQS = [
  {
    question: 'Can my business advertise in Newcastle Digest?',
    answer:
      'Yes. Features and placements are available through Digest Studio packages and related work. Scope is agreed before anything goes out.',
  },
  {
    question: 'How many subscribers does Newcastle Digest have?',
    answer: `Newcastle Digest has ${NEWCASTLE_DIGEST.subscribersPlain} subscribers, with a ${NEWCASTLE_DIGEST.averageOpenRatePlain}.`,
  },
  {
    question: 'Who reads Newcastle Digest?',
    answer:
      'Locals in Newcastle and nearby areas who want a weekly read on food, events and what is happening around the city.',
  },
  {
    question: 'What advertising options are available?',
    answer:
      'Options include package features and placements arranged through Digest Studio, including Visibility Boost, Local Launch Pack and Growth Partner. Scope is agreed before anything goes out.',
  },
  {
    question: 'How does local advertising connect to my website and SEO?',
    answer:
      'The aim is to put a clear offer in front of local readers who already open the Digest, then connect that attention back to a useful website, search presence and follow-up process.',
  },
] as const;
