import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/Layout';
import StructuredData from '../../components/StructuredData';
import QuickAnswer from '../../components/QuickAnswer';
import SummaryBox from '../../components/SummaryBox';
import ArticleTOC from '../../components/ArticleTOC';
import Breadcrumb from '../../components/Breadcrumb';
import LeadForm from '../../components/LeadForm';
import ScrollReveal from '../../components/ScrollReveal';
import {
  ACADEMY,
  CPL_HOURS,
  CPL_COST,
  DGCA_PAPERS,
  EDUCATION,
  EXAM_RULES,
  LICENCES,
  MEDICAL_STANDARDS,
  RTR,
  papersSummary,
  cplHoursSummary,
} from '../../lib/facts';
import { generateHowToSchema } from '../../lib/schema';

const CANONICAL = 'https://weoneaviation.in/how-to-become-a-pilot/in-india';
const CPL = LICENCES.find((licence) => licence.code === 'CPL');
const ATPL = LICENCES.find((licence) => licence.code === 'ATPL');
const CLASS1 = MEDICAL_STANDARDS.classes.find((medicalClass) => medicalClass.cls === 'Class 1');
const CLASS2 = MEDICAL_STANDARDS.classes.find((medicalClass) => medicalClass.cls === 'Class 2');

const sections = [
  ['quick-overview-of-the-commercial-pilot-pathway', 'Quick Overview of the Commercial Pilot Pathway'],
  ['types-of-pilots-in-india', 'Types of Pilots in India'],
  ['eligibility-and-educational-requirements', 'Eligibility and Educational Requirements'],
  ['step-by-step-commercial-pilot-training-process', 'Step-by-Step Commercial Pilot Training Process'],
  ['training-costs-budgeting-and-limited-financial-resources', 'Training Costs, Budgeting, and Limited Financial Resources'],
  ['training-duration-and-common-causes-of-delay', 'Training Duration and Common Causes of Delay'],
  ['dgca-medical-requirements', 'DGCA Medical Requirements'],
  ['dgca-examinations-and-ground-training', 'DGCA Examinations and Ground Training'],
  ['flying-experience-and-cpl-requirements', 'Flying Experience and CPL Requirements'],
  ['how-to-choose-a-flying-school-in-india', 'How to Choose a Flying School in India'],
  ['cadet-pilot-programme-vs-conventional-cpl-training', 'Cadet Pilot Programme vs Conventional CPL Training'],
  ['pilot-training-in-india-vs-abroad', 'Pilot Training in India vs Abroad'],
  ['career-progression-after-obtaining-a-cpl', 'Career Progression After Obtaining a CPL'],
  ['pilot-career-prospects-and-salary-in-india', 'Pilot Career Prospects and Salary in India'],
  ['common-mistakes-aspiring-pilots-should-avoid', 'Common Mistakes Aspiring Pilots Should Avoid'],
  ['document-checklist-for-aspiring-pilots', 'Document Checklist for Aspiring Pilots'],
  ['how-weone-aviation-supports-aspiring-pilots', 'How WeOne Aviation Supports Aspiring Pilots'],
  ['frequently-asked-questions', 'Frequently Asked Questions'],
  ['official-sources-and-references', 'Official Sources and References'],
].map(([id, title]) => ({ id, title }));

const pilotSteps = [
  {
    title: 'Verify your academic eligibility',
    desc: `${EDUCATION.requirement}. Check that your board documents and names are consistent before applying.`,
  },
  {
    title: 'Complete an early DGCA medical assessment',
    desc: 'Review the current DGCA medical process and seek an assessment before paying a large flying-school deposit. Confirm which medical class applies to each licensing stage directly with DGCA.',
  },
  {
    title: 'Obtain a DGCA computer number',
    desc: 'Apply through the Pariksha portal using the current document-verification instructions for your education board.',
  },
  {
    title: 'Prepare for and pass the DGCA theory examinations',
    desc: `Study the prescribed subjects and pass ${papersSummary()} separately, subject to the current examination rules.`,
  },
  {
    title: 'Complete the radio and language requirements',
    desc: `Complete the required ${RTR.name} examination and obtain the applicable English Language Proficiency endorsement. Verify the current procedure and validity directly with DGCA.`,
  },
  {
    title: 'Choose an approved Flying Training Organisation',
    desc: 'Verify current DGCA approval and compare active aircraft, instructor availability, written fees, refund terms and training-record transfer conditions.',
  },
  {
    title: 'Complete the required flying experience',
    desc: `Log at least ${CPL_HOURS.total} hours within the applicable recency window and meet each Schedule II category and sub-limit.`,
  },
  {
    title: 'Pass the required flight skill tests',
    desc: 'Complete the applicable day, night, cross-country and rating tests within the validity windows specified by current DGCA rules.',
  },
  {
    title: 'Apply for the Commercial Pilot Licence',
    desc: 'Submit the required logbook records, examination passes, medicals, radio and language credentials and skill-test reports through the current DGCA licensing process.',
  },
];

const faqs = [
  {
    q: 'How can I become a pilot in India after 12th?',
    a: `Pass Class 12 with Physics and Mathematics, verify the current DGCA medical requirements, obtain a computer number, pass the prescribed theory papers and ${RTR.name} examination, complete at least ${CPL_HOURS.total} flying hours at an approved FTO, pass the required skill tests and apply for the CPL.`,
  },
  {
    q: 'What is the minimum age to become a commercial pilot in India?',
    a: `Schedule II lists ${CPL.minAge} years as the minimum CPL age. If you are close to that age, confirm with DGCA when the age requirement must be met for your application.`,
  },
  {
    q: 'Can a commerce or arts student become a pilot in India?',
    a: 'Yes. Students who did not pass Physics and Mathematics at Class 12 can complete both subjects at Senior Secondary level through NIOS or another recognised board, subject to current DGCA document-verification requirements.',
  },
  {
    q: 'Can I become a pilot without Mathematics?',
    a: 'No. The CPL academic requirement includes Physics and Mathematics at the 10+2 level. A student who did not study or pass Mathematics can pursue a recognised Senior Secondary route to complete the subject.',
  },
  {
    q: 'Can I become a pilot in India after graduation?',
    a: 'Yes. A college degree is not a DGCA requirement for a CPL. Graduates still need the required 10+2 Physics and Mathematics or a recognised equivalent route, and must meet the medical, examination and flying requirements.',
  },
  {
    q: 'How much does it cost to become a pilot in India?',
    a: 'The total varies with the FTO, aircraft and hourly rates, additional flying, ratings, taxes, accommodation, travel and later Type Rating. There is no verified private-school market price here; request an itemised current quotation and compare the included and excluded charges.',
  },
  {
    q: 'How long does it take to become a commercial pilot in India?',
    a: 'DGCA rules set licensing and flying-experience requirements, not one completion time. Examination schedules, weather, aircraft serviceability, instructor capacity, student progress and licensing checks affect the timeline.',
  },
  {
    q: 'Can I become a pilot if my family cannot afford the full training cost upfront?',
    a: 'Ask banks about their current education-loan eligibility and coverage, and ask FTOs whether they offer written milestone-based payment terms. Compare interest, collateral, refund conditions and repayment timing carefully; employment after CPL is not guaranteed.',
  },
  {
    q: 'How do I choose a DGCA-approved flying school?',
    a: 'Check the FTO against DGCA’s current approved-organisation information, confirm its approval status, compare serviceable aircraft and instructors per trainee, ask for a detailed written fee and refund agreement, and speak with current trainees about actual scheduling.',
  },
  {
    q: 'How many flying hours are required for a CPL in India?',
    a: `The minimum is ${CPL_HOURS.total} total hours within the applicable preceding period. The hours include the required PIC, cross-country, instrument and night experience; verify all sub-limits and recency conditions against Schedule II, Section J.`,
  },
  {
    q: 'Is DGCA Class 1 medical certification mandatory?',
    a: `The CAR revision cited in this guide lists Class 1 standards for a Commercial Pilot Licence. In that revision, ${CLASS1.validity} Confirm the current CAR revision and approved-centre instructions with DGCA before booking.`,
  },
  {
    q: 'Who conducts the RTR (Aero) examination in India?',
    a: `The Radio Telephone Operator (Restricted) Certificate and Licence Rules, 2025 assign the ${RTR.name} examination process to DGCA. Check current DGCA notices for the examination schedule, written and practical stages, and applicable validity.`,
  },
  {
    q: 'Is an airline cadet pilot programme mandatory to become an airline pilot?',
    a: 'No. A student can pursue conventional CPL training and apply to airline recruitment when eligible. Cadet programmes have separate admission conditions, fees and selection processes; neither route guarantees employment.',
  },
  {
    q: 'Is a job guaranteed after completing pilot training?',
    a: 'No. A CPL is a licence, not a job offer. Employment depends on vacancies, the employer’s selection process, required ratings and medical fitness, and successful completion of any airline training.',
  },
  {
    q: 'Is Type Rating included in standard CPL training?',
    a: 'Usually, Type Rating on a commercial airliner is separate from the CPL course on trainer aircraft. Confirm exactly what a school or cadet-programme package includes in its written quotation.',
  },
  {
    q: 'Can I become a pilot if I wear spectacles?',
    a: 'Wearing spectacles does not by itself determine medical fitness. DGCA medical eligibility depends on the individual examination and current standards for corrected vision and other clinical findings; consult a DGCA-approved medical examiner.',
  },
  {
    q: 'Can I become a pilot at 25 or 30 years of age?',
    a: `The DGCA minimum-age rule does not itself impose an upper age for CPL issue. Airline cadet programmes and employers may set their own recruitment criteria, and medical fitness must be maintained under the applicable rules.`,
  },
  {
    q: 'What is the difference between a CPL and an ATPL?',
    a: `A CPL authorises commercial flying within its privileges and conditions. An ATPL is a higher licence for the privileges specified in the Aircraft Rules, including acting as pilot-in-command where applicable. The minimum age listed for an ATPL is ${ATPL.minAge}; experience and examination requirements must be checked against the current amended Schedule II.`,
  },
];

const faqSchemaItems = faqs.map(({ q, a }) => ({ question: q, answer: a }));

const howToSchema = generateHowToSchema({
  name: 'How to become a pilot in India',
  description: 'The route to an Indian Commercial Pilot Licence, from academic eligibility and medical assessment to examinations, flying experience and licence application.',
  url: CANONICAL,
  steps: pilotSteps,
});

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to Become a Pilot in India: Eligibility, Training, Fees and Career Path',
  description: 'A guide to Indian commercial pilot eligibility, medical assessments, DGCA examinations, flying training, costs and career options.',
  inLanguage: 'en-IN',
  dateModified: '2026-12-03',
  mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
  author: { '@type': 'Organization', name: ACADEMY.name, url: ACADEMY.url },
  publisher: { '@type': 'Organization', name: ACADEMY.name, url: ACADEMY.url },
};

const P = 'text-gray-600 text-sm leading-relaxed mb-4';
const H2 = 'font-montserrat text-2xl font-bold text-av-blue mb-4 underline-orange';
const A = 'text-av-orange font-semibold hover:underline';
const tableClass = 'w-full text-sm border-collapse';

export default function InIndia() {
  return (
    <Layout
      title="How to Become a Pilot in India: Steps, Fees & Eligibility"
      description="Learn how to become a commercial pilot in India. Explore DGCA eligibility, Class 1 and Class 2 medicals, ground exams, flying training, fees, and career progression."
      canonical="/how-to-become-a-pilot/in-india"
      includeDefaultFAQs={false}
      schemaFaqItems={faqSchemaItems}
    >
      <Head>
        <meta key="og:title" property="og:title" content="How to Become a Pilot in India: Eligibility, Training, Fees & Career Path" />
        <meta key="og:description" property="og:description" content="A complete guide for Indian students and parents covering DGCA pilot eligibility, medical assessments, theory examinations, flying school selection, training costs, and airline career pathways." />
      </Head>
      <StructuredData data={[articleSchema, howToSchema]} />

      <div className="relative h-72 overflow-hidden flex items-center justify-center pt-16">
        <Image
          src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1920&q=80"
          alt="Aircraft on a runway representing pilot training in India"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4">
          <div className="section-tag mb-3">India Guide</div>
          <h1 className="font-montserrat text-3xl md:text-5xl font-black text-white">
            How to Become a Pilot in India: Eligibility, Training, Fees and Career Path
          </h1>
          <p className="text-white/70 mt-3 text-sm">DGCA eligibility, examinations, flying training and career options</p>
        </div>
      </div>

      <section className="pt-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb />
          <QuickAnswer
            question="How do you become a pilot in India?"
            answer={`Meet the DGCA education and medical requirements, clear the prescribed theory and radio examinations, complete at least ${CPL_HOURS.total} hours of flying experience at an approved FTO, pass the required skill tests and apply for a Commercial Pilot Licence. The time and total cost vary by student and training organisation.`}
          />
          <SummaryBox
            title="Commercial Pilot Licence pathway at a glance"
            items={[
              `Education: ${EDUCATION.requirement}`,
              `CPL minimum age: ${CPL.minAge} years under Schedule II`,
              `Theory examinations: ${papersSummary()}`,
              `Flight experience: ${cplHoursSummary()}`,
              `Separate radio and English proficiency requirements apply`,
              'No fixed training duration or verified market-wide private-school fee',
              'A CPL does not guarantee airline employment',
            ]}
          />
          <ArticleTOC headings={sections} />
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 space-y-12">
            <ScrollReveal>
              <section id={sections[0].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[0].title}</h2>
                <p className={P}>The civilian Commercial Pilot Licence pathway combines education, medical fitness, examinations, radio and language qualifications, flight experience and skill tests. The requirements are set by DGCA and the Aircraft Rules; the time and private training costs depend on the training organisation and the individual student.</p>
                <div className="overflow-x-auto mb-4">
                  <table className={tableClass}>
                    <thead><tr className="bg-av-blue text-white"><th className="text-left p-3">Requirement area</th><th className="text-left p-3">Standard or practical step</th></tr></thead>
                    <tbody>
                      <tr className="border-b"><td className="p-3 font-semibold">Education</td><td className="p-3">{EDUCATION.requirement}</td></tr>
                      <tr className="border-b"><td className="p-3 font-semibold">Minimum licence age</td><td className="p-3">SPL {LICENCES.find((l) => l.code === 'SPL').minAge}; PPL {LICENCES.find((l) => l.code === 'PPL').minAge}; CPL {CPL.minAge} years, subject to applicable rules</td></tr>
                      <tr className="border-b"><td className="p-3 font-semibold">Theory</td><td className="p-3">{papersSummary()}</td></tr>
                      <tr className="border-b"><td className="p-3 font-semibold">Radio and language</td><td className="p-3">{RTR.name} and applicable ICAO ELP endorsement</td></tr>
                      <tr className="border-b"><td className="p-3 font-semibold">Flight experience</td><td className="p-3">At least {CPL_HOURS.total} hours with category and recency requirements</td></tr>
                      <tr className="border-b"><td className="p-3 font-semibold">Outcome</td><td className="p-3">CPL issued after all current prerequisites and tests are satisfied</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[1].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[1].title}</h2>
                <p className={P}>“Pilot” can refer to several different careers. A civilian DGCA licence and a military flying career follow separate authorities and selection routes, so decide which one you mean before paying for training.</p>
                <ul className="list-disc pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li><strong>Commercial pilot:</strong> A DGCA licence holder who may fly within the privileges of the licence and applicable operating rules.</li>
                  <li><strong>Airline pilot:</strong> A commercial pilot employed by an airline after a separate recruitment and training process.</li>
                  <li><strong>Private pilot:</strong> A PPL holder who flies for private purposes within the licence privileges, not for payment.</li>
                  <li><strong>Military pilot:</strong> A member of the armed forces who qualifies through defence recruitment and military flight training.</li>
                </ul>
                <p className={P}>This guide covers the civilian commercial <Link href="/pilot-training-in-india" className={A}>pilot training in India</Link> pathway.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[2].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[2].title}</h2>
                <p className={P}>The DGCA academic requirement is Class 10+2 with Physics and Mathematics from a recognised board or university. A college degree is not itself a DGCA CPL requirement; a flying school or airline cadet scheme can set separate admission conditions.</p>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mb-2">What is the minimum age?</h3>
                <p className={P}>Schedule II lists {CPL.minAge} years as the minimum age for a CPL. If you are close to that age, confirm with DGCA when the age requirement must be met for your application.</p>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mb-2">Do I need Physics and Mathematics in Class 12?</h3>
                <p className={P}>Yes, the subjects must be passed at the 10+2 level. Students from Commerce, Arts, Humanities or Biology streams may complete the missing subjects through NIOS or another recognised open board, subject to DGCA verification. See our guide to <Link href="/how-to-become-a-pilot-after-12th" className={A}>how to become a pilot after 12th</Link>.</p>
                <p className={P}>Schools and cadet programmes may ask for marks beyond the DGCA baseline. Confirm the specific institution’s admission criteria separately from licensing eligibility.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[3].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[3].title}</h2>
                <p className={P}>Students can complete theory before flying or study subjects alongside flight training. The order can vary, but a student must satisfy every prerequisite before applying for the licence.</p>
                <ol className="list-decimal pl-6 text-gray-600 text-sm leading-relaxed space-y-3">
                  {pilotSteps.map((step, index) => (
                    <li id={`step-${index + 1}`} key={step.title} className="scroll-mt-28">
                      <strong>{step.title}.</strong> {step.desc}
                    </li>
                  ))}
                </ol>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[4].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[4].title}</h2>
                <p className={P}>Pilot training requires a substantial budget. Separate the FTO’s flying charges from examinations, medical assessments, accommodation and any later ratings; private FTO fees vary, so use current itemised quotations rather than an unsourced online range.</p>
                <p className={P}>
                  One official comparison point is IGRUA’s published Ab-initio to CPL fixed-wing fee of {CPL_COST.benchmark.feeLabel}, displayed on its course page when checked on {CPL_COST.verifiedOn}. The published course includes {CPL_COST.benchmark.includes.join('; ').toLowerCase()}. IGRUA lists the following as additional or excluded expenses: {CPL_COST.benchmark.excludes.join('; ').toLowerCase()}. The prospectus or current admission notice controls the fee for a specific intake.
                </p>
                <p className={P}>
                  <a href={CPL_COST.benchmark.source} target="_blank" rel="noopener noreferrer" className={A}>View IGRUA’s approved courses and published fees</a>. The fee is not a market-wide rate and may change between admissions.
                </p>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mb-2">What costs should I include?</h3>
                <div className="overflow-x-auto">
                  <table className={tableClass}>
                    <thead><tr className="bg-av-blue text-white"><th className="text-left p-3">Expense</th><th className="text-left p-3">What to verify</th></tr></thead>
                    <tbody>
                      <tr className="border-b"><td className="p-3">Medical assessments</td><td className="p-3">Examiner, testing and any follow-up costs; confirm applicable DGCA process.</td></tr>
                      <tr className="border-b"><td className="p-3">Ground classes</td><td className="p-3">Optional teaching format, included materials and assessment support.</td></tr>
                      <tr className="border-b"><td className="p-3">Computer number and theory exams</td><td className="p-3">Check current Pariksha instructions and official charges, if any.</td></tr>
                      <tr className="border-b"><td className="p-3">RTR (Aero)</td><td className="p-3">Check official application charges, exam location, travel and optional preparation costs.</td></tr>
                      <tr className="border-b"><td className="p-3">Flying training</td><td className="p-3">Aircraft hourly rates, fuel clauses, taxes, simulator or multi-engine time and landing charges.</td></tr>
                      <tr className="border-b"><td className="p-3">Additional flying</td><td className="p-3">Rates for extra instruction, repeat tests and any flying beyond the minimum experience.</td></tr>
                      <tr className="border-b"><td className="p-3">Licence application</td><td className="p-3">Current statutory charges and payment process on the official portal.</td></tr>
                      <tr className="border-b"><td className="p-3">Equipment and living costs</td><td className="p-3">Headset, charts, books, uniform, accommodation, food and transport.</td></tr>
                      <tr className="border-b"><td className="p-3">Post-CPL Type Rating</td><td className="p-3">Whether the employer requires it and what the programme includes or excludes.</td></tr>
                    </tbody>
                  </table>
                </div>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mt-5 mb-2">How can I compare two quotations?</h3>
                <ol className="list-decimal pl-6 text-gray-600 text-sm leading-relaxed space-y-2 mb-4">
                  <li>Compare taxes, fuel escalation clauses and payment timing.</li>
                  <li>Confirm whether multi-engine, instrument, simulator and skill-test costs are included.</li>
                  <li>Ask whether aircraft rental and examiner charges for check flights are extra.</li>
                  <li>Get the extra-hour rates for single-engine and multi-engine training in writing.</li>
                  <li>Compare accommodation, meals and local transport at the airfield.</li>
                </ol>
                <p className={P}>Also ask whether an advertised amount is inclusive of applicable taxes, and whether its aircraft-hour basis and flying components match the second quotation. The published IGRUA page states that no GST applies to that fee at present; tax treatment for other providers may differ.</p>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mb-2">What if my family cannot pay upfront?</h3>
                <p className={P}>Ask banks directly about their current education-loan rules and ask FTOs for written milestone payment and refund terms. Consider collateral, interest, co-borrower requirements and how repayments work if airline hiring takes time. Do not treat an instructor job or an airline offer as guaranteed financing.</p>
                <p className={P}>A government academy’s dated prospectus can provide one published comparison point, but any figure must include its course name, included hours, exclusions and taxes. No private-school market fee is asserted here. See <Link href="/cost-transparency" className={A}>how to compare CPL training costs</Link>.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[5].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[5].title}</h2>
                <p className={P}>There is no single DGCA-mandated completion duration for a CPL. Theory examination dates, medical appointments, weather, aircraft serviceability, instructor capacity, the student’s progress and licence processing all affect the actual time.</p>
                <ul className="list-disc pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li><strong>Exams and medicals:</strong> Available sessions, retakes and appointment capacity affect scheduling.</li>
                  <li><strong>Flying the required experience:</strong> Weather, serviceable aircraft, instructors and daily flying slots determine pace.</li>
                  <li><strong>Licensing and further training:</strong> Document checks, ratings and airline selection happen on separate timelines.</li>
                </ul>
                <p className={P}>Before enrolling, ask the FTO for recent trainee scheduling information and clarify which factors are estimates rather than guarantees.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[6].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[6].title}</h2>
                <p className={P}>The medical summary here follows CAR Section 7, Series C, Part I, Revision 7, dated 1 October 2025 and effective from 15 November 2025. Check DGCA for a later revision and the current eGCA instructions before booking.</p>
                <p className={P}>In that revision, {CLASS1.licences.join(', ')} use Class 1 standards, while Class 2 covers {CLASS2.licences.join(', ')}. The revision does not make a Class 2 medical a prerequisite for the initial Class 1 examination; it sets conditions for using a Class 2 certificate in the Class 1 process. Confirm that these provisions remain current with DGCA.</p>
                <p className={P}>Initial Class 1 examinations are restricted to designated centres. Confirm the current DGCA centre list and eGCA appointment instructions before travelling; initial examinations and routine renewals are not interchangeable.</p>
                <ul className="list-disc pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li>Use the current eGCA instructions to register and arrange the relevant medical assessment.</li>
                  <li>For Class 2, verify current examiner empanelment directly with DGCA; an old directory is not proof of current empanelment.</li>
                  <li>Under the cited revision, Class 1 validity depends on age and operation: {CLASS1.validity}</li>
                  <li>Under the cited revision, Class 2 validity also varies by age: {CLASS2.validity}</li>
                  <li>Bring relevant prior medical records, prescriptions and test results if requested.</li>
                </ul>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mt-4 mb-2">Do spectacles automatically disqualify an applicant?</h3>
                <p className={P}>No. Medical fitness is individual and depends on the applicable corrected-vision and other clinical standards. Consult a DGCA-approved medical examiner for a personal assessment; this page cannot determine an individual’s medical eligibility.</p>
                <p className={P}>Read the dedicated <Link href="/dgca-class-2-class-1-medical" className={A}>DGCA Class 2 and Class 1 medical guide</Link> and confirm current requirements with DGCA.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[7].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[7].title}</h2>
                <p className={P}>The DGCA Central Examination Organisation administers flight-crew theory examinations through the Pariksha portal. A ground school can help organise study, but joining one does not replace the required examination passes.</p>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mb-2">Which theory papers must I pass?</h3>
                <ol className="list-decimal pl-6 text-gray-600 text-sm leading-relaxed space-y-2 mb-4">
                  {DGCA_PAPERS.map((paper) => <li key={paper}><strong>{paper}.</strong></li>)}
                </ol>
                <p className={P}>The CAR text verified for this guide—Section 7, Series B, Part I, Revision 2, dated 13 February 2019—sets a {EXAM_RULES.theory.passMark}% pass mark in each subject and five-year validity for CPL and ATPL theory passes. Confirm the current CAR revision and the validity period that applies to your application before scheduling.</p>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mb-2">How do RTR, FRTOL and ELP differ?</h3>
                <ul className="list-disc pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li><strong>{RTR.name}:</strong> The Radio Telephone Operator (Restricted) Certificate and Licence Rules, 2025 assign the examination process to DGCA. Check current DGCA notices for the stages, schedule and validity.</li>
                  <li><strong>FRTOL:</strong> Radio-telephone licence requirements for flight operations; verify the precise licence sequence with DGCA.</li>
                  <li><strong>ELP:</strong> A separate aviation English assessment and endorsement. Confirm the applicable level and validity for the licence application.</li>
                </ul>
                <p className={P}>The current DGCA Pariksha <a href="https://pariksha.dgca.gov.in/Form/regwithdigi" target="_blank" rel="noopener noreferrer" className={A}>DigiLocker registration page</a> offers automatic computer-number generation to Indian candidates whose Class 10 and 12 records are available in DigiLocker, from the same recognised board or a combination of recognised boards. Aadhaar details must match, and the page lists additional document and photo requirements. If this route is unavailable or automatic generation fails, follow the portal’s current instructions. The registration page does not display a separate computer-number processing fee; check the current portal for any charge. Examination fees are separate.</p>
                <p className={P}>The computer number and exam schedule are managed on <Link href="/dgca-pariksha" className={A}>DGCA Pariksha</Link>. See the <Link href="/dgca-computer-number" className={A}>computer-number application guide</Link> and <Link href="/dgca-ground-classes" className={A}>DGCA ground classes</Link>.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[8].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[8].title}</h2>
                <p className={P}>The Schedule II, Section J text used for this guide sets at least {CPL_HOURS.total} hours of flight time for an aeroplane CPL within the prescribed preceding period. The subcategories sit within that total. Confirm the current rule and application conditions with DGCA before relying on the figures below.</p>
                <div className="overflow-x-auto mb-4">
                  <table className={tableClass}>
                    <thead><tr className="bg-av-blue text-white"><th className="text-left p-3">Experience category</th><th className="text-left p-3">Core requirement</th><th className="text-left p-3">Important condition</th></tr></thead>
                    <tbody>
                      <tr className="border-b"><td className="p-3">Total flight time</td><td className="p-3">{CPL_HOURS.total} hours</td><td className="p-3">Within the preceding {CPL_HOURS.recencyYears} years</td></tr>
                      {CPL_HOURS.components.map((item) => <tr key={item.label} className="border-b"><td className="p-3">{item.label}</td><td className="p-3">{item.hours} hours</td><td className="p-3">{item.note}</td></tr>)}
                    </tbody>
                  </table>
                </div>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mb-2">How do PIC and solo time relate?</h3>
                <p className={P}>Solo time is flight by a student as the sole occupant under the applicable authorisation. Pilot-in-command is a defined responsibility in aviation rules. Keep the logbook entries and endorsements accurate, and confirm how each flight is credited with the Chief Flying Instructor.</p>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mb-2">Is a full Instrument Rating or Multi-Engine Rating part of the CPL?</h3>
                <p className={P}>Required instrument experience is not automatically the same as holding a full Instrument Rating. A basic single-engine CPL and additional IR or MER endorsements are distinct; employer preferences differ. Ask the FTO what the quoted course includes and verify the current licensing rule before planning a rating.</p>
                <h3 className="font-montserrat text-lg font-bold text-av-blue mb-2">Which skill tests and records are needed?</h3>
                <p className={P}>Complete the General Flying Tests and cross-country skill tests required for your licence and meet the applicable PIC and night-flight recency conditions. Confirm the current validity windows and any additional tests for an Instrument Rating with DGCA before applying. Keep a complete, countersigned logbook and retain examination, medical and test records for licence review.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[9].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[9].title}</h2>
                <p className={P}>Before paying an FTO, verify that it appears on DGCA’s current approved list and that its approval covers the training you intend to undertake. Ask the school and current trainees about day-to-day capacity, not only what a brochure promises.</p>
                <ul className="list-disc pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li>Check approval status and validity directly against current DGCA information.</li>
                  <li>Obtain a signed training agreement listing aircraft, fees, payment stages, extra charges and refunds.</li>
                  <li>Ask about school-transfer procedure and release of logbooks and training records.</li>
                  <li>Compare airworthy aircraft and instructor availability with the number of enrolled trainees.</li>
                  <li>Consider local weather, airspace restrictions and expected flying opportunities.</li>
                  <li>Speak with current students about their actual schedules and training support.</li>
                </ul>
                <p className={P}>DGCA’s current circulars and each signed agreement determine the applicable terms. Seek independent advice before paying a large deposit or signing a contract.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[10].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[10].title}</h2>
                <p className={P}>A cadet programme and conventional CPL training are different routes, not guaranteed and guaranteed job options. Compare the actual written terms and selection conditions for the specific intake.</p>
                <div className="overflow-x-auto">
                  <table className={tableClass}>
                    <thead><tr className="bg-av-blue text-white"><th className="text-left p-3">Factor</th><th className="text-left p-3">Cadet programme</th><th className="text-left p-3">Conventional CPL</th></tr></thead>
                    <tbody>
                      <tr className="border-b"><td className="p-3">Selection</td><td className="p-3">Airline selection generally precedes the training route.</td><td className="p-3">Join an FTO; apply to employers separately after qualifying.</td></tr>
                      <tr className="border-b"><td className="p-3">Training structure</td><td className="p-3">Programme specifies partner schools and sequence.</td><td className="p-3">Student chooses training providers and sequence.</td></tr>
                      <tr className="border-b"><td className="p-3">Costs</td><td className="p-3">Check what the total package includes and excludes.</td><td className="p-3">Compare separate ground, flying and later rating expenses.</td></tr>
                      <tr className="border-b"><td className="p-3">Flexibility</td><td className="p-3">Programme contract and schedules govern changes.</td><td className="p-3">More provider choice, subject to licence requirements.</td></tr>
                      <tr className="border-b"><td className="p-3">Employment</td><td className="p-3">Any conditional offer remains subject to programme terms and checks.</td><td className="p-3">Compete for openings after licensing; no job is guaranteed.</td></tr>
                      <tr className="border-b"><td className="p-3">Risk</td><td className="p-3">Review failure, delay, refund and withdrawal clauses.</td><td className="p-3">Hiring conditions may change after the student qualifies.</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[11].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[11].title}</h2>
                <p className={P}>Indian and overseas flight schools can both lead to a licence route, but the costs and regulatory steps differ. Training abroad does not by itself provide an Indian CPL; verify conversion requirements before enrolment.</p>
                <ul className="list-disc pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li><strong>Training conditions:</strong> Weather and aircraft scheduling vary by base; request actual recent training schedules rather than assuming a faster route.</li>
                  <li><strong>Total budget:</strong> Include flights, visa, health insurance, accommodation and exchange-rate changes for overseas study.</li>
                  <li><strong>Conversion:</strong> A foreign licence conversion may require a DGCA medical, examinations, radio qualification, flying recency and skill tests under current CARs.</li>
                  <li><strong>Records:</strong> Confirm that aircraft category, cross-country, night and other logbook records meet DGCA requirements.</li>
                </ul>
                <p className={P}>Use the current <a href="https://www.dgca.gov.in/" target="_blank" rel="noopener noreferrer" className={A}>DGCA CAR library</a> and consult DGCA before signing a foreign-school agreement.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[12].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[12].title}</h2>
                <p className={P}>After earning a CPL, candidates may apply for airline recruitment or other commercial flying roles. Each employer sets its own selection and training conditions; the licence alone does not ensure a job or command position.</p>
                <ol className="list-decimal pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li><strong>Complete ratings required for the role.</strong> An airline may require an instrument, multi-engine or aircraft Type Rating.</li>
                  <li><strong>Clear employer assessments.</strong> Recruitment may include technical, psychometric, simulator and interview stages.</li>
                  <li><strong>Complete airline training.</strong> Successful candidates undergo operator training before line duties.</li>
                  <li><strong>Consider other commercial work.</strong> Charter, cargo or flight instruction may be options subject to qualifications and vacancies.</li>
                  <li><strong>Progress to ATPL privileges.</strong> The ATPL has separate age, experience, examination and skill-test requirements under the current amended Schedule II.</li>
                </ol>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[13].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[13].title}</h2>
                <p className={P}>Pilot hiring and remuneration vary by employer, role, aircraft, experience and market conditions. Airlines do not publish one uniform salary scale for all pilots, and no earnings figure or job outcome is promised here.</p>
                <ul className="list-disc pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li>Entry-level non-airline roles have terms that vary by operator and position.</li>
                  <li>Airline trainee and junior First Officer arrangements depend on the employer’s current contract and training pathway.</li>
                  <li>Experienced First Officer and Captain compensation differs by airline, fleet, seniority and allowances.</li>
                </ul>
                <p className={P}>Check current employer recruitment notices and written employment terms rather than budgeting against unsourced online salary ranges.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[14].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[14].title}</h2>
                <ul className="list-disc pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li>Paying a large deposit before checking medical eligibility and written refund terms.</li>
                  <li>Choosing an FTO based only on an advertised starting fee.</li>
                  <li>Assuming a quoted total includes extra hours, taxes, ratings, living costs or Type Rating.</li>
                  <li>Assuming a CPL guarantees immediate airline employment.</li>
                  <li>Leaving radio, language or examination requirements until the end of training.</li>
                  <li>Allowing missing or inaccurate logbook entries to accumulate.</li>
                  <li>Enrolling overseas without checking the current DGCA conversion rules.</li>
                </ul>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[15].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[15].title}</h2>
                <p className={P}>Keep originals and secure copies of your records from the first application onward. The exact uploads depend on the current DGCA portal instructions and your route.</p>
                <ul className="list-disc pl-6 text-gray-600 text-sm leading-relaxed space-y-2">
                  <li><strong>Education and computer number:</strong> Class 10 and 12 marksheets and certificates, open-board records if applicable, identity documents and board-verification records.</li>
                  <li><strong>Medical:</strong> eGCA profile, medical assessments, specialist reports and prescriptions if applicable.</li>
                  <li><strong>FTO admission:</strong> Signed training agreement, identity and airfield-entry documents, medical evidence and payment records.</li>
                  <li><strong>CPL application:</strong> Certified logbook extracts, DGCA examination passes, radio qualification, ELP endorsement, skill-test reports and current medical documents.</li>
                </ul>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[16].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[16].title}</h2>
                <p className={P}>We One Aviation provides DGCA ground training and career counselling for students and parents planning the academic and examination stages. We help students understand the computer-number process, plan study and compare training routes and budgets.</p>
                <p className={P}>We teach ground subjects in Dwarka and online. DGCA issues licences and radio credentials; practical flight training is conducted by independent DGCA-approved Flying Training Organisations. We do not promise airline placement.</p>
                <p className={P}>Contact the <Link href="/contact" className={A}>academic team</Link> to ask about current class availability and discuss your study plan.</p>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[17].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[17].title}</h2>
                <div className="space-y-5">
                  {faqs.map((faq, index) => (
                    <section key={faq.q} id={`faq-${index + 1}`} className="scroll-mt-28 border-b border-gray-200 pb-4">
                      <h3 className="font-montserrat font-bold text-av-blue mb-2">{index + 1}. {faq.q}</h3>
                      <p className={P}>{faq.a}</p>
                    </section>
                  ))}
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section id={sections[18].id} className="scroll-mt-28">
                <h2 className={H2}>{sections[18].title}</h2>
                <ol className="list-decimal pl-6 text-gray-600 text-sm leading-relaxed space-y-3">
                  <li><strong>Aircraft Rules, 1937, Schedule II:</strong> Sections J and M cover CPL and ATPL licensing requirements. <a href="https://www.indiacode.nic.in/handle/123456789/1362" target="_blank" rel="noopener noreferrer" className={A}>India Code</a>.</li>
                  <li><strong>DGCA Civil Aviation Requirements:</strong> Section 7 covers flight-crew standards, training and licensing. Consult the current documents directly through <a href="https://www.dgca.gov.in/" target="_blank" rel="noopener noreferrer" className={A}>DGCA</a>.</li>
                  <li><strong>RTR examinations:</strong> DGCA’s <a href="https://pariksha.dgca.gov.in/PDFViewer.jsp?pdf=A9B3BE706F8876E31D7C662DB83CD1EA" target="_blank" rel="noopener noreferrer" className={A}>RTR written-examination notice</a>, <a href="https://www.dgca.gov.in/digigov-portal/Upload?attachId=4b%2BBnXDFxz%2BpYPEwYABDsg%3D%3D&flag=iframeAttachView" target="_blank" rel="noopener noreferrer" className={A}>RTR practical-examination notice</a> and current <a href="https://pariksha.dgca.gov.in/" target="_blank" rel="noopener noreferrer" className={A}>Pariksha portal</a>.</li>
                  <li><strong>FTO training agreements:</strong> See <a href="https://www.dgca.gov.in/digigov-portal/Upload?attachId=3vEPtZKM7StOcv02tN%2FFQA%3D%3D&flag=iframeAttachView" target="_blank" rel="noopener noreferrer" className={A}>DGCA Flying Training Circular 02 of 2026</a>; check for later circulars.</li>
                  <li><strong>Computer-number automation:</strong> See DGCA Pariksha’s <a href="https://pariksha.dgca.gov.in/Form/regwithdigi" target="_blank" rel="noopener noreferrer" className={A}>current DigiLocker registration page</a> and the <a href="https://www.civilaviation.gov.in/sites/default/files/2026-04/annual-report-english-2025-moca.pdf" target="_blank" rel="noopener noreferrer" className={A}>Ministry of Civil Aviation Annual Report 2025–26</a>.</li>
                  <li><strong>Medical requirements:</strong> The medical-standard facts on this page refer to DGCA CAR Section 7, Series C, Part I, Revision 7, dated 1 October 2025, effective 15 November 2025. Verify the current version and centre lists through <a href="https://www.dgca.gov.in/digigov-portal/?dynamicPage=civilAviationRequirements%2F6%2F0%2FviewDynamicRulesReq" target="_blank" rel="noopener noreferrer" className={A}>DGCA’s CAR library</a>.</li>
                  <li><strong>Licence and medical applications:</strong> Use the official <a href="https://egca.dgca.gov.in/" target="_blank" rel="noopener noreferrer" className={A}>eGCA portal</a> and confirm its current services through DGCA.</li>
                  <li><strong>Published FTO fee reference:</strong> <a href={CPL_COST.benchmark.source} target="_blank" rel="noopener noreferrer" className={A}>IGRUA approved courses and fee schedule</a>. Confirm the current admission notice and fee terms.</li>
                  <li><strong>Open-board subject route:</strong> <a href="https://www.nios.ac.in/" target="_blank" rel="noopener noreferrer" className={A}>National Institute of Open Schooling</a>; confirm subject and examination details directly with NIOS and DGCA.</li>
                </ol>
                <p className={`${P} mt-4`}>Regulations and portal instructions can change. Confirm the version in force on the date you apply; this guide is general information, not an individual licensing or medical determination.</p>
              </section>
            </ScrollReveal>
          </article>

          <aside className="space-y-6">
            <ScrollReveal delay={200}><LeadForm title="Get Free Counselling" /></ScrollReveal>
            <ScrollReveal delay={300}>
              <div className="bg-av-orange rounded-2xl p-6 text-white">
                <h2 className="font-montserrat font-bold mb-3">Pilot career progression</h2>
                <ol className="space-y-2 text-sm">
                  <li>Commercial Pilot Licence</li>
                  <li>First Officer, subject to employer selection</li>
                  <li>Further experience and required ratings</li>
                  <li>ATPL and command assessment, subject to current rules and employer requirements</li>
                </ol>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h2 className="font-montserrat font-bold text-av-blue mb-3">Related guides</h2>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/commercial-pilot-license-eligibility" className={A}>CPL eligibility</Link></li>
                  <li><Link href="/dgca-computer-number" className={A}>DGCA computer number</Link></li>
                  <li><Link href="/dgca-ground-classes" className={A}>DGCA ground classes</Link></li>
                  <li><Link href="/dgca-class-2-class-1-medical" className={A}>Medical requirements</Link></li>
                  <li><Link href="/how-to-choose-an-aviation-academy" className={A}>Evaluate an aviation academy</Link></li>
                </ul>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
