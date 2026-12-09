type SanityRule = {
  required: () => SanityRule;
};

const post = {
  name: 'post',
  title: 'Post',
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
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: SanityRule) => Rule.required(),
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
    },
    {
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    },
    {
      name: 'topics',
      title: 'Topic clusters',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'AI search optimisation & AEO', value: 'AI search optimisation & AEO' },
          { title: 'Local SEO', value: 'Local SEO' },
          { title: 'Website development', value: 'Website development' },
          { title: 'Reputation management', value: 'Reputation management' },
          { title: 'Newcastle business marketing', value: 'Newcastle business marketing' },
        ],
        layout: 'tags',
      },
      description:
        'Optional topic tags for future content clusters. Do not create empty category pages from these.',
    },
    {
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }],
    },
  ],
};

export default post;
