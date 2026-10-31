import Image from "next/image";
import { img } from "@/lib/data";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { RevealText } from "./RevealText";

type Crumb = { href: string; label: string };

/** Inner-page header: photograph under a teal veil, breadcrumb, headline and a line of context. */
export function PageHero({ title, text, image, crumbs, children }: { title: string; text?: string; image: string; crumbs: Crumb[]; children?: React.ReactNode }) {
  const a = img(image);
  return (
    <header className="relative isolate overflow-hidden bg-teal text-ivory">
      <Image src={a.src} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(15_59_58/0.94)_0%,rgb(15_59_58/0.78)_50%,rgb(15_59_58/0.35)_100%)]" />
      <div className="container-x py-20 md:py-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-ivory/70">
            <li><TransitionLink href="/" className="hover:text-brass-light">Home</TransitionLink></li>
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-ivory">{c.label}</span>
                ) : (
                  <TransitionLink href={c.href} className="hover:text-brass-light">{c.label}</TransitionLink>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <RevealText as="h1" onScroll={false} delay={0.2} className="mt-8 max-w-4xl text-h1">
          {title}
        </RevealText>
        {text && <p className="mt-7 max-w-2xl text-lead text-ivory/80">{text}</p>}
        {children}
      </div>
    </header>
  );
}
