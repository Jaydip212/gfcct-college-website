import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { ButtonLink } from "@/components/ui/section";

export default function NotFound() {
  return (
    <section className="py-24 lg:py-32">
      <Container>
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-pine">
          <span aria-hidden="true" className="h-px w-7 bg-gold" />
          Error 404
        </p>
        <h1 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.2rem,4.6vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.02em] text-ink">
          That page is not on this campus.
        </h1>
        <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
          The link may be old, or the page may have moved during the redesign. Try the programmes list or
          the admissions pages instead.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to the homepage</ButtonLink>
          <ButtonLink href="/courses" variant="outline">
            Browse programmes
          </ButtonLink>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] text-ink-soft">
          <Link href="/admissions" className="link-quiet">
            Admissions
          </Link>
          <Link href="/faculty" className="link-quiet">
            Faculty
          </Link>
          <Link href="/contact" className="link-quiet">
            Contact
          </Link>
          <span className="inline-flex items-center gap-1.5">
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Use the browser back button to return
          </span>
        </div>
      </Container>
    </section>
  );
}
