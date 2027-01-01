export const VISIBILITY_CATEGORIES = [
  {
    id: 'gbp',
    name: 'Google Business Profile',
    description: 'How you show up when someone searches your business on Google.',
    questions: [
      'Is your Google Business Profile claimed and verified?',
      'Do you have 20+ Google reviews?',
      'Have you posted on your Google Business Profile in the last 30 days?',
    ],
  },
  {
    id: 'seo',
    name: 'Local SEO',
    description: 'Whether Newcastle locals can find you when they search for your service.',
    questions: [
      'Does your website mention your Newcastle suburb and service in the page title?',
      'Are you listed on at least 5 local directories (Yellow Pages, True Local, etc.)?',
      'Do you appear in the Google Map Pack for your main service?',
    ],
  },
  {
    id: 'reviews',
    name: 'Reviews & Reputation',
    description: "What customers see when they're deciding whether to trust you.",
    questions: [
      'Do you actively ask customers for reviews?',
      'Do you respond to all your Google reviews?',
      'Do you have a system for handling negative reviews?',
    ],
  },
  {
    id: 'social',
    name: 'Social & Content',
    description: 'How active and consistent your presence is beyond Google.',
    questions: [
      'Do you post on social media at least once a week?',
      'Have you published a blog post or local guide in the last 3 months?',
      'Do you have a consistent visual brand across your social profiles?',
    ],
  },
  {
    id: 'web',
    name: 'Website & Conversion',
    description: 'Whether your website actually turns visitors into calls and bookings.',
    questions: [
      'Does your website load in under 3 seconds on mobile?',
      'Is your phone number clickable on mobile?',
      'Does your homepage clearly state what you do and where you are?',
    ],
  },
] as const;

export type VisibilityAuditLead = {
  submissionId: string;
  firstname: string;
  email: string;
  phone: string;
  businessName: string;
  suburb: string;
  industry: string;
  auditScore: number;
  auditBand: string;
  answers: Record<string, boolean>;
};

export function parseVisibilityAnswers(value: unknown): Record<string, boolean> {
  if (typeof value !== 'object' || value === null) return {};
  const answers: Record<string, boolean> = {};
  for (const [key, answer] of Object.entries(value)) {
    if (typeof answer === 'boolean') answers[key] = answer;
  }
  return answers;
}

export function validateVisibilityAuditLead(input: VisibilityAuditLead): string | null {
  if (!input.firstname.trim()) return 'Add your first name.';
  if (!input.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    return 'Enter a valid email address.';
  }
  if (!input.businessName.trim()) return 'Add your business name.';
  if (!input.suburb.trim()) return 'Add your suburb or location.';
  if (!input.industry.trim()) return 'Choose an industry.';
  return null;
}

export function formatVisibilityAnswers(answers: Record<string, boolean>): string[] {
  const lines: string[] = [];
  for (const category of VISIBILITY_CATEGORIES) {
    lines.push(`${category.name}:`);
    category.questions.forEach((question, index) => {
      const key = `${category.id}-${index}`;
      const value = answers[key];
      const label = value === true ? 'Yes' : value === false ? 'No' : 'Not answered';
      lines.push(`- ${question} ${label}`);
    });
  }
  return lines;
}
