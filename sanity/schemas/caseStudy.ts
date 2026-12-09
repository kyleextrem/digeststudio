/**
 * Optional Sanity document shape for future case studies.
 * Supports SEO/AEO measurement fields without requiring empty metric sections
 * to be published on the current static case study pages.
 */
type SanityRule = {
  required: () => SanityRule;
};

const caseStudy = {
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule: SanityRule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule: SanityRule) => Rule.required(),
    },
    {
      name: 'clientName',
      title: 'Client / project name',
      type: 'string',
    },
    {
      name: 'isInternalBrand',
      title: 'Internal brand project',
      type: 'boolean',
      description:
        'Mark true for Digest Studio / Digest Media owned brands such as Newcastle Digest or Testimo.',
      initialValue: false,
    },
    {
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
    },
    {
      name: 'problem',
      title: 'Initial problem',
      type: 'text',
      rows: 4,
    },
    {
      name: 'workUndertaken',
      title: 'Work undertaken',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'methodology',
      title: 'Methodology',
      type: 'text',
      rows: 4,
    },
    {
      name: 'technologies',
      title: 'Technologies / capabilities',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'relatedServices',
      title: 'Related Digest Studio services',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'verifiedOutcomes',
      title: 'Verified outcomes',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Only include outcomes that can be verified. Do not invent metrics.',
    },
    {
      name: 'baselineDate',
      title: 'Baseline date',
      type: 'date',
    },
    {
      name: 'measurementPeriod',
      title: 'Measurement period',
      type: 'string',
      description: 'e.g. Jan–Mar 2026',
    },
    {
      name: 'organicSearchPerformance',
      title: 'Organic search performance notes',
      type: 'text',
      rows: 3,
    },
    {
      name: 'aiRecommendationRate',
      title: 'AI recommendation rate notes',
      type: 'text',
      rows: 3,
    },
    {
      name: 'aiCitationRate',
      title: 'AI citation rate notes',
      type: 'text',
      rows: 3,
    },
    {
      name: 'conversionOutcomes',
      title: 'Relevant conversion outcomes',
      type: 'text',
      rows: 3,
    },
    {
      name: 'limitations',
      title: 'Methodology limitations',
      type: 'text',
      rows: 3,
      description:
        'Explain measurement caveats. Empty metric sections should not be published on the live site.',
    },
    {
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    },
  ],
};

export default caseStudy;
