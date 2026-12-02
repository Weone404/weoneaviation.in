import Layout from '../components/Layout';
import Link from 'next/link';
import Breadcrumb from '../components/Breadcrumb';
import QuickAnswer from '../components/QuickAnswer';
import SummaryBox from '../components/SummaryBox';
import PeopleAlsoAsk from '../components/PeopleAlsoAsk';
import LeadForm from '../components/LeadForm';
import ScrollReveal from '../components/ScrollReveal';
import StructuredData from '../components/StructuredData';
import { generateFAQSchema } from '../lib/schema';
import {
  ACADEMY, FDTL, PILOT_SUPPLY, CPL_HOURS, CPL_COST, PARIKSHA, EXAM_RULES, DGCA_PAPERS,
  LICENCES, inr,
} from '../lib/facts';

/*
 * /commercial-pilot-license-salary — rebuilt 2026-09-15.
 *
 * WHAT THIS PAGE USED TO BE. The highest-volume page on the site, 74,120
 * mapped monthly searches, answering "what does a commercial pilot earn" with
 * ₹1.5–3 lakh entry level, ₹6–10 lakh captain and per-country monthly bands
 * for the USA, Australia, the UAE and Singapore. None of it traced to
 * anything. The public sources reviewed did not establish a comparable
 * India-wide pilot pay scale; repeating unattributed ranges would imply
 * evidence this page cannot provide.
 *
 * The page therefore avoids estimating compensation and explains what a
 * candidate can verify: published licensing and duty-time rules, and the
 * terms that must be checked in an actual employer offer. Duty-time limits
 * are safety rules; they do not establish how an airline structures pay.
 *
 * The page answers what can be checked without inventing an income figure:
 * licensing requirements, regulatory limits and published training costs.
 *
 * DO NOT ADD a rupee salary figure to this page without a primary source and
 * the date it was read. "Several sites say X" is not a source. The owner's
 * standing rule also bars any salary claim tied to this academy's graduates.
 *
 * WATCH OUT: CAR Section 7 Series 'J' Part I carries the same four numbers and
 * applies to CABIN CREW. Part III is the flight crew one. See lib/facts.js.
 */

const LAST_UPDATED = '31 October 2026';
const PAGE_UPDATED = '2 December 2026';
const PAGE_UPDATED_ISO = '2026-12-02';
const CANONICAL = 'https://weoneaviation.in/commercial-pilot-license-salary';

/* Offer questions a candidate can verify directly with an employer. */
const drivers = [
  {
    title: 'Rank',
    detail: 'First Officer and Captain are different roles with different responsibilities. No comparable public Indian pay scale by rank was verified; check the employer’s current written terms and upgrade criteria.',
  },
  {
    title: 'Hours flown',
    detail: 'Ask whether any compensation depends on flight time, duty or roster. DGCA flight-time limits are safety rules and do not show how much of a particular employer’s pay is variable.',
  },
  {
    title: 'Fleet',
    detail: 'Fleet assignment can affect qualifications and duties. The sources reviewed do not quantify a standard pay premium by aircraft type, so compare written terms for the actual role.',
  },
  {
    title: 'Employment type',
    detail: 'Employment terms may differ by contract. Compare gross pay, variable components, allowances, benefits, deductions and training obligations in writing.',
  },
  {
    title: 'The hiring cycle',
    detail: 'A licence does not guarantee a job. The time between licence issue and employment depends on vacancies and selection; no salary applies before a paid role begins.',
  },
];

const peopleAlsoAsk = [
  {
    q: 'What is the salary of a commercial pilot in India?',
    a: 'No comparable public national salary scale by rank and employer was verified for this page. Pay terms belong to the employer and contract; an unattributed monthly estimate is not a verified national figure.',
  },
  {
    q: 'How many hours can an airline pilot fly in a year in India?',
    a: `A maximum of ${FDTL.limits[3].hours} hours of flight time in 365 consecutive days, under ${FDTL.citation}, ${FDTL.limits[3].clause}. The shorter limits are ${FDTL.limits.slice(0, 3).map((l) => `${l.hours} hours in ${l.period}`).join(', ')}. These are ceilings set for fatigue reasons, not targets, and most pilots fly below them.`,
  },
  {
    q: 'Is there a pilot shortage in India?',
    a: `The Ministry of Civil Aviation's published position is: "${PILOT_SUPPLY.statement}" This is a statement about pilot availability, not a salary statistic. It does not establish a pay premium or guarantee a job at any career stage.`,
  },
  {
    q: 'How many commercial pilot licences does India issue each year?',
    a: `${PILOT_SUPPLY.cplIssued.map((r) => `${r.year}: ${r.count.toLocaleString('en-IN')}`).join('; ')} — ${PILOT_SUPPLY.cplIssuedTotal.toLocaleString('en-IN')} in total over that period, as given to Parliament and published by PIB on 2 August 2024. The last figure is a part-year count to 17 July 2024 and should not be compared with the full years above it.`,
  },
  {
    q: 'Does a captain earn more than a first officer?',
    a: 'Captain and First Officer are different roles, but no comparable public pay scale by rank was verified for this page. Check the actual airline offer rather than assuming a rupee difference.',
  },
  {
    q: 'What does it cost to become a commercial pilot in India?',
    a: `This is the side of the arithmetic that can actually be checked, which is why it is the side to plan against. The one publicly comparable figure is ${CPL_COST.benchmark.school}, whose published course fee is ${CPL_COST.benchmark.feeLabel}. Private flying schools publish little. DGCA's own charges are separate and fixed: ${inr(PARIKSHA.fees.regularPerPaper)} per examination paper, plus the medical.`,
  },
  {
    q: 'Do pilots get paid during training?',
    a: 'Pay during training depends on the specific programme and employer agreement. A student-funded flight-school course is not an employment offer; read any cadet or sponsored-programme terms in writing before assuming a stipend or salary.',
  },
];

const faqs = [
  { q: 'Why does this page not give a salary figure?', a: 'The public sources reviewed did not establish a comparable India-wide pilot pay scale by rank and employer. This page does not repeat estimates unless a primary source supports the amount, role and reference period.' },
  { q: 'What about the figures this page used to show?', a: 'They were removed on 15 September 2026. The page carried entry-level and captain monthly bands for India and per-country bands for the USA, Australia, the UAE and Singapore. None traced to a primary source, so all of them went.' },
  { q: 'Is pilot pay fixed or variable?', a: 'The pay structure depends on the employer and contract. Ask which components are guaranteed and which, if any, depend on flying, duty or roster. Flight-time limits are safety rules; they do not establish a salary.' },
  { q: 'What is the minimum weekly rest a pilot gets?', a: `${FDTL.weeklyRest} This was raised from 36 hours in the revision DGCA notified on 8 January 2024, which also redefined night as 0000 to 0600, cut night landings from a maximum of six to two, and capped night flight time at 8 hours. Operators had to comply by 1 June 2024.` },
  { q: 'Does We One Aviation guarantee a salary or a job?', a: ACADEMY.scope },
  { q: 'What should I plan against instead?', a: `The cost, which is partly published, and the requirements, which are entirely published: ${CPL_HOURS.total} hours of flying, ${DGCA_PAPERS.length} written papers at ${EXAM_RULES.theory.passMark}% each, a Class 1 medical, RTR (A), and a minimum age of ${LICENCES.find((l) => l.code === 'CPL').minAge} for the licence. Those are the numbers worth building a plan on.` },
  { q: 'Do overseas airlines pay more?', a: 'There is no like-for-like comparison in the sources reviewed for this page. Compare dated offers in the same currency and pay basis, and account for tax, benefits, living costs, licensing and work eligibility.' },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Commercial Pilot Salary in India: Public Evidence and Offer Factors',
  description: 'What public sources establish about commercial pilot salary evidence in India, why no verified rank-based range is listed, and what to check in an airline offer.',
  inLanguage: 'en-IN',
  dateModified: PAGE_UPDATED_ISO,
  articleSection: 'Pilot career',
  keywords: 'commercial pilot salary, commercial pilot salary in India, airline pilot pay, pilot offer terms',
  mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
  image: { '@type': 'ImageObject', url: 'https://weoneaviation.in/Logo.webp' },
  author: { '@type': 'Organization', name: ACADEMY.name, url: ACADEMY.url },
  publisher: { '@type': 'EducationalOrganization', name: ACADEMY.name, url: ACADEMY.url, logo: { '@type': 'ImageObject', url: 'https://weoneaviation.in/Logo.webp' } },
  citation: [...FDTL.sources, ...PILOT_SUPPLY.sources].map((c) => ({ '@type': 'CreativeWork', name: c.label, url: c.url })),
};

const H2 = 'font-montserrat text-2xl font-bold text-av-blue mb-4 mt-12 scroll-mt-24';
const P = 'text-gray-600 text-sm leading-relaxed mb-4';
const A = 'text-av-blue font-semibold hover:text-av-orange transition-colors';

export default function CPLSalaryPage() {
  return (
    <Layout
      title="Commercial Pilot Salary in India: Evidence | We One"
      description="What public sources show about commercial pilot salary in India, why no verified rank-based range is listed, and what to check in an airline offer."
    >
      <StructuredData data={[articleSchema, generateFAQSchema(faqs)]} />

      <header className="bg-gradient-to-br from-av-blue via-av-navy to-av-blue py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-tag justify-center">Pilot pay, honestly</p>
          <h1 className="font-montserrat text-3xl md:text-5xl font-black text-white leading-tight">
            Commercial Pilot Salary in India
          </h1>
          <p className="text-white/70 text-sm mt-4 max-w-2xl mx-auto">
            No comparable public India-wide salary scale by rank and employer was verified for this page. Here is
            what candidates can check instead, and what to confirm in a real offer.
          </p>
        </div>
      </header>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">
          <article className="lg:col-span-2">
            <ScrollReveal>
              <Breadcrumb />

              <p className="text-xs text-gray-500 mb-5">
                Page updated {PAGE_UPDATED}. Flight duty limits read on {LAST_UPDATED} against the current CAR and the DGCA notification behind its
                latest revision. <a href="#sources" className={A}>Sources below</a>.
              </p>

              <QuickAnswer
                question="What does a commercial pilot earn in India?"
                answer="No comparable public India-wide salary scale by rank and employer was verified for this page. A salary depends on the employer's written terms; flight-time rules are safety limits, not a way to calculate pay. Plan using verifiable costs and treat future income as unknown until an employer makes an offer."
              />

              <SummaryBox
                title="What can and cannot be shown"
                items={[
                  'Cannot be shown: a comparable India-wide pilot pay scale by rank and employer from the sources reviewed.',
                  `Can be shown: flying is capped at ${FDTL.limits[3].hours} hours in 365 days, ${FDTL.limits[2].hours} in 90, ${FDTL.limits[1].hours} in 28 and ${FDTL.limits[0].hours} in 7`,
                  'Can be shown: minimum weekly rest of 48 continuous hours including two local nights',
                  `Can be shown: the cost side — ${CPL_COST.benchmark.school} publishes ${CPL_COST.benchmark.feeLabel}, and DGCA charges ${inr(PARIKSHA.fees.regularPerPaper)} a paper`,
                  `Can be shown: the government's position is "${PILOT_SUPPLY.statement}"`,
                  `Can be shown: ${PILOT_SUPPLY.cplIssuedTotal.toLocaleString('en-IN')} Commercial Pilot Licences issued over the five-year period to July 2024`,
                  'Cannot be shown: a verified national salary difference between First Officers and Captains',
                  'True without a figure: a licence is not a job, and the wait varies with the hiring cycle',
                ]}
              />

              <h2 id="no-figure" className={H2}>Why there is no number on this page</h2>
              <p className={P}>
                Until 15 September 2026 this page carried monthly bands &mdash; an entry-level range, a captain range, and
                per-country figures for the USA, Australia, the UAE and Singapore. They have been removed, because not one
                of them could be traced to a primary source.
              </p>
              <p className={P}>
                Individual employers set their own terms, and a specific contract or vacancy can provide information for
                that role. The sources reviewed for this page did not provide a comparable national scale by rank,
                experience and employer. An unsourced online range cannot fill that gap.
              </p>
              <p className={P}>
                We are also the wrong people to tell you what you will earn. {ACADEMY.scope} Any earnings figure from us
                would be a claim about someone else&rsquo;s payroll.
              </p>
              <p className={P}>
                For published benchmarks beyond India, see our{' '}
                <Link href="/pilot-salary" className={A}>worldwide pilot salary comparison</Link>.
                It keeps country-specific sources and their measurement limits separate from this India guide.
              </p>

              <h2 id="ceiling" className={H2}>What is published: the ceiling on flying</h2>
              <p className={P}>
                DGCA publishes flight-time limits for safety. Those limits do not establish an airline&rsquo;s pay structure
                or the share of compensation, if any, linked to flight time. Under {FDTL.citation}, applicable to{' '}
                {FDTL.appliesTo}:
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
                  <thead className="bg-av-blue text-white">
                    <tr>
                      <th className="text-left p-3 font-montserrat">Period</th>
                      <th className="text-left p-3 font-montserrat">Maximum flight time</th>
                      <th className="text-left p-3 font-montserrat">Clause</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-600">
                    {FDTL.limits.map((l) => (
                      <tr key={l.period} className="border-t border-gray-200 odd:bg-gray-50">
                        <td className="p-3">{l.period}</td>
                        <td className="p-3 font-semibold text-av-blue whitespace-nowrap">{l.hours} hours</td>
                        <td className="p-3 whitespace-nowrap">{l.clause}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={P}>
                Read that {FDTL.limits[3].hours}-hour annual figure carefully. It is a <em>ceiling</em> imposed for fatigue
                reasons, not a target and not a typical year. These limits do not predict a pilot&rsquo;s roster, salary or
                take-home pay.
              </p>
              <p className={P}>{FDTL.weeklyRest}</p>

              <h2 id="rev-2024" className={H2}>What changed in the January 2024 flight-time rules?</h2>
              <p className={P}>
                The current limits come from a revision DGCA notified on 8 January 2024, with operators required to comply
                by 1 June 2024. It tightened the rules in five ways:
              </p>
              <ul className="space-y-2 mb-6">
                {FDTL.rev2024.map((r) => (
                  <li key={r.slice(0, 30)} className="flex gap-2 items-start text-sm text-gray-600">
                    <span className="text-av-orange font-bold flex-shrink-0">&ndash;</span>{r}
                  </li>
                ))}
              </ul>
              <p className={P}>
                These provisions are fatigue-management rules. They do not establish pay rates or show how an employer
                adjusts compensation when a roster changes.
              </p>

              <h2 id="supply" className={H2}>What do the government&rsquo;s pilot-supply figures establish?</h2>
              <p className={P}>
                Asked in Parliament about pilot availability, the Ministry of Civil Aviation answered:
              </p>
              <blockquote className="border-l-4 border-av-orange bg-gray-50 rounded-r-xl p-5 mb-4">
                <p className="text-av-blue text-sm leading-relaxed font-semibold">&ldquo;{PILOT_SUPPLY.statement}&rdquo;</p>
                <p className="text-gray-500 text-xs mt-2">&mdash; {PILOT_SUPPLY.statementSource}</p>
              </blockquote>
              <p className={P}>
                This statement concerns pilot availability, not salary or the relative pay of different ranks. It does not
                quantify a shortage by employer, establish a pay premium, or guarantee a job. Use it as supply context only.
              </p>
              <p className={P}>
                The supply side, from the same release: the number of Commercial Pilot Licences DGCA issued each year.
              </p>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
                  <thead className="bg-av-blue text-white">
                    <tr>
                      <th className="text-left p-3 font-montserrat">Year</th>
                      <th className="text-left p-3 font-montserrat">Commercial Pilot Licences issued</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-600">
                    {PILOT_SUPPLY.cplIssued.map((r) => (
                      <tr key={r.year} className="border-t border-gray-200 odd:bg-gray-50">
                        <td className="p-3">{r.year}</td>
                        <td className="p-3 font-semibold text-av-blue">{r.count.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                    <tr className="border-t-2 border-av-blue bg-av-light">
                      <td className="p-3 font-semibold text-av-blue">Total over the period</td>
                      <td className="p-3 font-semibold text-av-blue">{PILOT_SUPPLY.cplIssuedTotal.toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className={P}>
                One caution so you do not misread it: {PILOT_SUPPLY.cplIssuedNote.charAt(0).toLowerCase()}{PILOT_SUPPLY.cplIssuedNote.slice(1)}
              </p>
              <p className={P}>
                {PILOT_SUPPLY.growthNote} {PILOT_SUPPLY.whatItMeans}
              </p>
              <p className={P}>
                The licence itself does not establish a job, promotion date or income. For post-CPL options, see{' '}
                <Link href="/blogs/how-pilots-build-hours" className={A}>how pilots build hours after a CPL</Link>; verify
                each employer&rsquo;s selection and upgrade criteria separately.
              </p>

              <h2 id="drivers" className={H2}>What should you verify in a pilot job offer?</h2>
              <p className={P}>
                These details can differ between written offers. Confirm each item with the employer instead of assuming
                a standard pay structure.
              </p>
              <div className="space-y-4 mb-6">
                {drivers.map((d) => (
                  <div key={d.title} className="border border-gray-200 rounded-xl p-5">
                    <p className="font-montserrat font-bold text-av-blue text-sm mb-1">{d.title}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{d.detail}</p>
                  </div>
                ))}
              </div>

              <h2 id="plan" className={H2}>Plan against the cost, not the income</h2>
              <p className={P}>
                The arithmetic that matters before you commit runs the other way round from the one people attempt. The
                income side is unknowable. The cost side is partly published, and it is knowable enough to decide on.
              </p>
              <p className={P}>
                The one publicly comparable training figure is {CPL_COST.benchmark.school}&rsquo;s published{' '}
                {CPL_COST.benchmark.feeLabel}. DGCA&rsquo;s own charges sit on top and are fixed:{' '}
                {inr(PARIKSHA.fees.regularPerPaper)} per examination paper in a regular session,{' '}
                {inr(PARIKSHA.fees.olodePerPaper)} on demand, plus the medical. The full picture, including what a quoted
                fee usually excludes, is on <Link href="/cost-transparency" className={A}>the cost page</Link>.
              </p>
              <p className={P}>
                And the requirements are entirely published: {CPL_HOURS.total} hours of flying, {DGCA_PAPERS.length} written
                papers at {EXAM_RULES.theory.passMark}% each, a Class 1 medical, RTR (A), and a minimum age of{' '}
                {LICENCES.find((l) => l.code === 'CPL').minAge}. Start from{' '}
                <Link href="/commercial-pilot-license-eligibility" className={A}>CPL eligibility</Link>, and if you are
                choosing where to train, <Link href="/how-to-choose-an-aviation-academy" className={A}>how to check an
                aviation academy</Link> covers what you can verify before paying anyone.
              </p>

              <PeopleAlsoAsk items={peopleAlsoAsk} />

              <section className="mt-10">
                <h2 id="faqs" className={H2}>Frequently asked questions</h2>
                <div className="space-y-3">
                  {faqs.map((f) => (
                    <details key={f.q} className="border border-gray-200 rounded-xl p-4">
                      <summary className="font-semibold text-av-blue text-sm cursor-pointer">{f.q}</summary>
                      <p className="text-gray-600 text-sm leading-relaxed mt-2">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>

              <h2 id="sources" className={H2}>Sources</h2>
              <p className={P}>Read on {LAST_UPDATED}. Everything on this page traces to one of these documents.</p>
              <ul className="space-y-2 mb-8">
                {[...FDTL.sources, ...PILOT_SUPPLY.sources].map((c) => (
                  <li key={c.url} className="flex gap-2 items-start text-sm text-gray-600">
                    <span className="text-av-orange font-bold flex-shrink-0">&ndash;</span>
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className={A}>{c.label}</a>
                  </li>
                ))}
              </ul>

              <div className="bg-av-blue rounded-2xl p-6">
                <h3 className="font-montserrat text-lg font-bold text-white mb-2">The question behind the question</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Most people asking what a pilot earns are really asking whether the training is worth committing to. That
                  is a conversation about the cost, the timeline and your own circumstances, and it is one we will have
                  straight with you at {ACADEMY.streetAddress}, {ACADEMY.addressLocality} {ACADEMY.postalCode} &mdash; phone{' '}
                  {ACADEMY.phoneDisplay}, or {ACADEMY.email}. We will not put a salary number in front of you, because we do not
                  have one to give.
                </p>
              </div>
            </ScrollReveal>
          </article>

          <aside className="lg:col-span-1">
            <div className="sticky top-28">
              <LeadForm />
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
