import Link from 'next/link';
import Image from 'next/image';
import { FOUNDER } from '@/lib/business';

type AuthorBylineProps = {
  publishedAt?: string;
  modifiedAt?: string;
  compact?: boolean;
};

export default function AuthorByline({
  publishedAt,
  modifiedAt,
  compact = false,
}: AuthorBylineProps) {
  const publishedLabel = publishedAt
    ? new Date(publishedAt).toLocaleDateString('en-AU', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;

  const modifiedLabel =
    modifiedAt && modifiedAt !== publishedAt
      ? new Date(modifiedAt).toLocaleDateString('en-AU', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : null;

  if (compact) {
    return (
      <p className="text-sm text-accent/50">
        By{' '}
        <Link
          href={FOUNDER.aboutPath}
          className="font-medium text-accent underline underline-offset-4 hover:text-primary"
        >
          {FOUNDER.name}
        </Link>
        {publishedLabel ? ` · ${publishedLabel}` : null}
        {modifiedLabel ? ` · Updated ${modifiedLabel}` : null}
      </p>
    );
  }

  return (
    <aside className="mt-14 rounded-2xl border border-[#ececec] bg-[#fafafa] p-6 md:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <Image
          src={FOUNDER.imagePath}
          alt={FOUNDER.name}
          width={72}
          height={72}
          className="h-[72px] w-[72px] rounded-2xl object-cover"
        />
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent/35">
            Written by
          </p>
          <Link
            href={FOUNDER.aboutPath}
            className="font-heading text-lg font-bold tracking-tight text-accent hover:text-primary"
          >
            {FOUNDER.name}
          </Link>
          <p className="mt-1 text-[14px] leading-relaxed text-accent/55">
            {FOUNDER.description}
          </p>
          {(publishedLabel || modifiedLabel) && (
            <p className="mt-3 text-[13px] text-accent/40">
              {publishedLabel ? `Published ${publishedLabel}` : null}
              {publishedLabel && modifiedLabel ? ' · ' : null}
              {modifiedLabel ? `Updated ${modifiedLabel}` : null}
            </p>
          )}
          <p className="mt-3 text-[13px]">
            <Link
              href={FOUNDER.aboutPath}
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              More about {FOUNDER.givenName}
            </Link>
            {' · '}
            <Link
              href="/about-digest-studio"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              About Digest Studio
            </Link>
          </p>
        </div>
      </div>
    </aside>
  );
}
