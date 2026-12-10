import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import Chip from "@/components/ui/Chip";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import { caseHref } from "@/content/cases";

// Direction E (brief: docs/briefs/selected-work-direction-e.md, mockup: docs/briefs/selected-work-direction-e.html).
// Two levels: one wide FanDuel featured band, then three separate cards with gaps, each identified by its company
// logo cover. Covers are greyscale at rest and colour on hover or focus. An in-progress row closes the section.

// One colour image per cover. Greyscale at rest only where hover exists, so touch screens show colour.
const coverFilter =
  "[@media(hover:hover)]:grayscale [@media(hover:hover)]:brightness-[.94] " +
  "group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.03] " +
  "group-focus-visible:grayscale-0 group-focus-visible:brightness-100 group-focus-visible:scale-[1.03] " +
  "transition-[filter,transform] duration-[400ms] ease-out motion-reduce:transition-none";

export default function SelectedWork() {
  return (
    <section id="work" className="container-page py-section">
      <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-40">
        <div className="flex flex-col gap-24">
          <Chip as="h2">Selected work</Chip>
          <p className="type-body-md max-w-[788px] text-secondary">
            Each piece opens into a full case study: the decisions, the trade-offs, and what I’d do differently.
          </p>
        </div>
        <Link
          href="/work/"
          className="type-mono-md group inline-flex shrink-0 items-center gap-8 text-action-accent underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:decoration-current"
        >
          All case studies
          <Arrow direction="up-right" size={12} />
        </Link>
      </div>

      <Reveal className="mt-56">
        <Featured />
      </Reveal>

      <div className="mt-24 grid grid-cols-1 gap-40 lg:grid-cols-3 lg:gap-24">
        <Reveal delay={0}>
          <AiCard />
        </Reveal>
        <Reveal delay={1}>
          <Card
            href={caseHref("newskit-account")}
            image="/images/home/cover-newskit.webp"
            alt="NewsKit logo"
            company="News UK"
            meta="2021–22 / Product"
            title="One account, multiple brands"
            body="Settings, subscriptions and notifications designed once, served across every masthead."
          />
        </Reveal>
        <Reveal delay={2}>
          <Card
            href={caseHref("nutmeg")}
            image="/images/home/cover-nutmeg.webp"
            alt="Nutmeg logo"
            company="Nutmeg"
            meta="2019–20 / Product"
            title="Mobile onboarding and native investing"
            body="New investment journeys from concept to launch, and dark mode on iOS and Android."
          />
        </Reveal>
      </div>

      {/* Not a link: the case study isn't written yet */}
      <div className="mt-40 flex flex-wrap items-center gap-16 border-t border-default pt-20">
        <Tag>In progress</Tag>
        <p className="type-body-sm text-primary">Token-powered colour system</p>
        <p className="type-mono-xs-med-upper text-secondary">FanDuel / 2022 / Systems</p>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <Link
      href={caseHref("fd-alignment-program")}
      className="group grid grid-cols-1 border border-default lg:grid-cols-[5fr_7fr]"
    >
      <div className="relative flex min-w-0 flex-col justify-between gap-40 bg-surface p-24 md:p-48">
        {/* Product theme surface on hover. Two layers so it follows the page's light or dark mode. */}
        <span
          aria-hidden
          data-theme="bluefield"
          data-mode="dark"
          className="absolute inset-0 bg-surface opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none [html[data-mode=light]_&]:hidden"
        />
        <span
          aria-hidden
          data-theme="bluefield"
          data-mode="light"
          className="absolute inset-0 bg-surface opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none [html[data-mode=dark]_&]:hidden"
        />
        <div className="relative">
          <div className="flex items-baseline gap-16">
            <span className="type-label-xs uppercase text-primary">FanDuel</span>
            <span className="type-mono-xs-med-upper text-secondary">2024–25 / Systems, leadership</span>
          </div>
          <h3 className="type-display-xs mt-16 text-primary transition-colors duration-300 group-hover:text-accent group-focus-visible:text-accent motion-reduce:transition-none">
            Design system alignment program
          </h3>
          <p className="type-body-sm mt-24 max-w-[420px] text-secondary">
            Scaling trust, not just components. Three embedded specialists, twenty-plus designers, and one adoption
            goal.
          </p>
        </div>
        <div className="relative">
          <div className="flex gap-24 border-t border-subtle pt-24 md:gap-40">
            <Stat value="5" label="Verticals" />
            <Stat value="20+" label="Designers" />
            <Stat value="3" label="Specialists" />
          </div>
          <span className="type-mono-md mt-24 inline-flex items-center gap-8 text-accent underline underline-offset-4">
            Read case study
            <Arrow />
          </span>
        </div>
      </div>
      {/* Cover is never cropped. Box colour matches the artwork's own background (#f0f0f0 at rest, white on hover),
          so any spare space above or below reads as part of it. */}
      <div className="relative order-first aspect-[16/10] min-w-0 overflow-hidden bg-[#f0f0f0] transition-colors duration-[400ms] group-hover:bg-white group-focus-visible:bg-white motion-reduce:transition-none lg:order-none lg:aspect-auto">
        <img
          src="/images/home/cover-fanduel.webp"
          alt="FanDuel logo"
          width={1440}
          height={900}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover object-center lg:object-contain ${coverFilter}`}
        />
      </div>
    </Link>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-8">
      <p className="type-heading-sm text-accent">{value}</p>
      <p className="type-mono-xs-med-upper text-secondary">{label}</p>
    </div>
  );
}

function Card({
  href,
  image,
  alt,
  company,
  meta,
  title,
  body,
}: {
  href: string;
  image: string;
  alt: string;
  company: string;
  meta: string;
  title: string;
  body: string;
}) {
  return (
    <CardShell href={href} company={company} meta={meta} title={title} body={body}>
      {/* #f0f0f0 matches the artwork's own background, so the box doesn't flash dark while the image loads */}
      <div className="relative aspect-[16/10] overflow-hidden border border-default bg-[#f0f0f0]">
        <img
          src={image}
          alt={alt}
          width={1440}
          height={900}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover ${coverFilter}`}
        />
      </div>
    </CardShell>
  );
}

function AiCard() {
  return (
    <CardShell
      href={caseHref("fd-ai-readiness")}
      company="FanDuel"
      meta="2026 / Systems, AI"
      title="The system becomes shared AI infrastructure"
      body="A governed source helps AI agents build accurately with the design system."
    >
      <div className="grid aspect-[16/10] place-items-center overflow-hidden border border-default bg-surface">
        <AiDiagram />
      </div>
    </CardShell>
  );
}

// One parent node fanning out to four parts, built from tokens. Same rest and hover filter as the image covers.
function AiDiagram() {
  return (
    <div aria-hidden className={`w-[296px] max-w-[80%] ${coverFilter}`}>
      <div className="mx-auto flex w-[240px] max-w-full flex-col items-center gap-8 rounded-sm border border-subtle bg-surface px-12 py-12 shadow-1">
        <svg width="18" height="18" viewBox="0 0 18 18" className="text-action-accent" fill="currentColor">
          <rect x="1" y="1" width="7" height="9" />
          <rect x="10" y="1" width="7" height="5" />
          <rect x="10" y="8" width="7" height="9" />
          <rect x="1" y="12" width="7" height="5" />
        </svg>
        <span className="type-label-xs text-primary">AI-READY DESIGN SYSTEM</span>
      </div>
      <svg
        viewBox="0 0 296 20"
        preserveAspectRatio="none"
        className="block h-[20px] w-full text-secondary"
        fill="none"
        stroke="currentColor"
      >
        <path vectorEffect="non-scaling-stroke" d="M148 0V10M34 10H262M34 10V20M110 10V20M186 10V20M262 10V20" />
      </svg>
      <div className="flex gap-8">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-[24px] flex-1 border border-subtle bg-surface" />
        ))}
      </div>
    </div>
  );
}

// Single link: cover, meta row, title, body. No card background or padding; the gap between cards separates them.
function CardShell({
  href,
  company,
  meta,
  title,
  body,
  children,
}: {
  href: string;
  company: string;
  meta: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="group block">
      {children}
      <div className="mt-20 flex gap-12">
        <p className="type-mono-xs-med-upper text-primary">{company}</p>
        <p className="type-mono-xs-med-upper text-secondary">{meta}</p>
      </div>
      <h3 className="type-title-md mt-12 text-primary transition-colors duration-300 group-hover:text-accent group-focus-visible:text-accent motion-reduce:transition-none">
        {title}
      </h3>
      <p className="type-body-sm mt-12 text-secondary">{body}</p>
    </Link>
  );
}
