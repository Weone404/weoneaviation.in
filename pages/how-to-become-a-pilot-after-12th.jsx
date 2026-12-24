import Layout from '../components/Layout';
import StructuredData from '../components/StructuredData';
import { generateFAQSchema, generateHowToSchema } from '../lib/schema';
import ScrollReveal from '../components/ScrollReveal';
import Link from 'next/link';

// ─── Data (verbatim from source content) ───────────────────────────────────

const processSteps = [
    {
        num: '1',
        icon: '🎓',
        title: 'Complete Class 12',
        desc: 'Complete Class 12 or confirm an accepted equivalent qualification with DGCA. Check the current Schedule II education requirements for the aeroplane CPL category, including subject and board documentation rules.',
    },
    {
        num: '2',
        icon: '🔢',
        title: 'Obtain a DGCA Computer Number',
        desc: 'Check whether a DGCA Computer Number is required for your category and confirm the current application process on DGCA Pariksha before registering for flight-crew theory examinations.',
    },
    {
        num: '3',
        icon: '🩺',
        title: 'Clear DGCA Medical Examination',
        desc: 'Confirm the medical assessment applicable to your licence stage with the current DGCA medical requirements. Class 1 and Class 2 assessments serve different stages and must not be assumed interchangeable.',
        footnote: 'Use the DGCA medical guide to check the current CAR, validity and booking requirements. Do not rely on an online medical claim or a fixed pass outcome.',
    },
    {
        num: '4',
        icon: '📚',
        title: 'Join DGCA Ground Classes',
        desc: 'Ground preparation can cover DGCA written examinations and the separate RTR (A) process. Confirm the current paper list and RTR applicability on DGCA Pariksha and the CPL syllabus guide.',
        footnote: 'Ask each provider which subjects, study materials, assessments and revision support are included. Do not treat a coaching institute as DGCA-approved based only on its marketing.',
    },
    {
        num: '5',
        icon: '📝',
        title: 'Pass DGCA Theory Examinations',
        desc: 'Verify the current written-paper list, pass rules and RTR (A) process on official DGCA sources before registration.',
        footnote: 'Check current dates and fees on DGCA Pariksha. Completion of ground classes does not guarantee an examination pass.',
    },
    {
        num: '6',
        icon: '🛩️',
        title: 'Join a DGCA-Approved Flying Training Organisation (FTO)',
        desc: 'Complete practical flight training at a student-selected DGCA-approved Flying Training Organisation. Verify the current approval and operating base in the official DGCA FTO list.',
        footnote: 'Confirm aircraft, instructor availability, operating base, charges and written terms directly with the organisation. We One Aviation does not operate an FTO.',
    },
    {
        num: '7',
        icon: '⏱️',
        title: 'Complete the Required Flying Hours',
        desc: 'Confirm the current aeroplane CPL flying-experience requirements in Schedule II Section J before planning training. Verify all hours and timing rules against the current official text.',
    },
    {
        num: '8',
        icon: '🪪',
        title: 'Obtain Your Commercial Pilot Licence (CPL)',
        desc: 'After completing the current DGCA requirements, a candidate may apply for the aeroplane CPL through the applicable DGCA process. Licence issue does not guarantee airline employment.',
        footnote: 'A CPL is a licence to pursue professional flying within its privileges. Airline recruitment remains a separate process.',
    },
];

const eligibilityList = [
    'Completion of Class 12 from a recognised board',
    'The current 10+2 subject and equivalency requirements must be checked against Schedule II and DGCA qualification guidance.',
    'The minimum age and application-date conditions must be checked against the current Schedule II section for the CPL category.',
    'The applicable DGCA medical assessment must be confirmed for the licence stage.',
    'The current DGCA written examinations and the separately applicable RTR (A) process must be confirmed.',
    'The current flying-experience and competency requirements must be confirmed before planning training.',
];

const skillsList = [
    { icon: '🗣️', label: 'Communication skills' },
    { icon: '🧭', label: 'Decision-making ability' },
    { icon: '🎖️', label: 'Leadership' },
    { icon: '🧩', label: 'Problem-solving' },
    { icon: '👁️', label: 'Situational awareness' },
    { icon: '⏰', label: 'Time management' },
    { icon: '🤝', label: 'Teamwork' },
    { icon: '📏', label: 'Discipline' },
    { icon: '💪', label: 'Confidence' },
    { icon: '📊', label: 'Analytical thinking' },
    { icon: '🧘', label: 'Stress management' },
    { icon: '🛡️', label: 'Safety awareness' },
];

const careerList = [
    'Commercial Airlines',
    'Regional Airlines',
    'Charter Aviation',
    'Cargo Airlines',
    'Corporate Aviation',
    'Flight Instruction',
    'Government Aviation Services',
    'Air Ambulance Operations',
    'Aerial Survey',
    'Aviation Training Organizations',
];

const offerList = [
    'DGCA ground-subject teaching',
    'Classroom batches in Dwarka and online batches outside Delhi',
    'Pilot career counselling',
    'Flight training arranged with partner flying schools',
];

const faqs = [
    {
        q: 'Can I become a pilot after 12th?',
        a: 'Yes. After Class 12, a student can check the current DGCA education and medical requirements, confirm whether a Computer Number is required for the applicable category, confirm the written-examination and RTR (A) process, complete approved flight training and apply for a CPL.',
    },
    {
        q: 'Which subjects are required to become a pilot after 12th?',
        a: 'The aeroplane CPL qualification rules are set out in DGCA Schedule II. Confirm the current 10+2 subject, board and equivalency requirements directly with DGCA; do not assume that an open-board or equivalent route is accepted.',
    },
    {
        q: 'How long does it take to become a commercial pilot?',
        a: 'There is no single end-to-end duration. Examination progress, aircraft availability, weather, and the selected flying school all affect the timeline; confirm the schedule directly with the school.',
    },
    {
        q: 'What is the first step to becoming a pilot after 12th?',
        a: 'The first step is completing Class 12 and confirming the current DGCA educational, subject and document requirements. You can then assess medical fitness, check the Computer Number process and plan ground and flight training.',
    },
    {
        q: 'What is the difference between a Commercial Pilot Licence and an airline pilot job?',
        a: 'A CPL is a DGCA licence that allows a holder to fly professionally for payment. Airline employment is a separate selection and training process; the licence alone does not guarantee an interview or a job.',
    },
    {
        q: 'When do I need a DGCA medical?',
        a: 'Medical requirements apply to licence stages. Confirm the applicable Class 1 or Class 2 assessment and sequencing with the current DGCA medical CAR and the dedicated medical guide.',
    },
];

// ─── Component ────────────────────────────────────────────────────────────────

const LAST_UPDATED = 'December 23, 2026';
const LAST_UPDATED_ISO = '2026-12-23';

const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to become a pilot after 12th in India: CPL pathway',
    description: 'The route after Class 12: eligibility, DGCA examinations and medical requirements, flight training at a flying school, and the CPL experience requirements.',
    inLanguage: 'en-IN',
    dateModified: LAST_UPDATED_ISO,
    mainEntityOfPage: 'https://weoneaviation.in/how-to-become-a-pilot-after-12th',
    publisher: { '@type': 'EducationalOrganization', name: 'We One Aviation Academy', url: 'https://weoneaviation.in' },
};

// Built from the SAME `processSteps` array the page renders.
const howToSchema = generateHowToSchema({
  name: 'How to become a pilot after 12th in India',
  description: 'Step-by-step route from Class 12 to a Commercial Pilot Licence: the DGCA computer number, the medical, ground classes, the theory papers, an approved flying school, the required hours and licence issue.',
  url: 'https://weoneaviation.in/how-to-become-a-pilot-after-12th',
  steps: processSteps,
});

export default function BecomeAPilotPage() {
    return (
        <Layout
            title="How to Become a Pilot After 12th in India | We One"
            description="How to become a pilot after 12th in India: check DGCA eligibility, medicals, examinations, approved FTO training and CPL steps. No fixed timeline or job guarantee."
        >
            <StructuredData data={[howToSchema, articleSchema, generateFAQSchema(faqs)]} />

            {/* ── Hero Banner ── */}
            <div className="bg-gradient-to-br from-av-blue via-av-navy to-av-blue py-20 px-4 text-center">
                <ScrollReveal>
                    <div className="section-tag">Pilot Career Guide</div>
                    <h1 className="font-montserrat text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
                        How to Become a Pilot After 12th in India: Step-by-Step CPL Pathway
                    </h1>

                    {/* Direct answer. Written to stand alone if extracted. */}
                    <p className="text-gray-700 leading-relaxed mb-6 text-base">
                        To become a pilot after 12th in India, confirm the current DGCA education and age requirements, obtain the applicable medical assessment, obtain a DGCA Computer Number if required for the candidate category, confirm the written-examination and RTR (A) process, complete approved flight training and apply for the CPL through DGCA. A licence does not guarantee airline employment.
                    </p>

                    <p className="text-gray-500 text-xs mb-8">{`Last updated: ${LAST_UPDATED}`}</p>

                    <h2 className="font-montserrat text-xl font-bold text-av-blue mb-3">Which current DGCA requirements should an applicant verify?</h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        Aircraft Rules, 1937, Schedule II is the relevant rule framework for an aeroplane CPL, but exact eligibility, medical, examination and flight-experience requirements should be checked against the current official text before an application.
                    </p>
                    <ul className="mb-6 space-y-2 text-sm text-gray-600">
                        <li>Age and application-date conditions.</li>
                        <li>Educational qualification and document equivalency.</li>
                        <li>The applicable DGCA medical assessment.</li>
                        <li>The current written-examination and RTR (A) process.</li>
                        <li>Approved FTO flight training and flying-experience requirements.</li>
                        <li>Licence application and competency checks.</li>
                    </ul>
                    <p className="text-gray-500 text-xs mb-10">
                        Regulatory sources: <a href="https://www.dgca.gov.in/digigov-portal/?page=jsp/dgca/InventoryList/headerblock/aircraftRules/aircraftRules.html" target="_blank" rel="noopener noreferrer" className="text-av-blue font-semibold underline hover:text-av-orange">Aircraft Rules, 1937</a>{' '}
                        and the <a href="https://www.dgca.gov.in/digigov-portal/" target="_blank" rel="noopener noreferrer" className="text-av-blue font-semibold underline hover:text-av-orange">DGCA regulatory portal</a>. These figures apply to the aeroplane CPL route described on this page. Confirm the current schedule and notices before applying.
                    </p>
                    <p className="text-gray-500 text-xs mb-10">
                        For the applicable medical requirement, use the{' '}
                        <Link href="/dgca-class-2-class-1-medical" className="text-av-blue font-semibold underline hover:text-av-orange">DGCA medical guide</Link>,
                        {' '}which identifies the current CAR revision and licence-stage distinction.
                    </p>
                    <p className="text-gray-500 text-xs mb-10">
                        For examination categories and the current pilot rules, use{' '}
                        <a href="https://pariksha.dgca.gov.in/home" target="_blank" rel="noopener noreferrer" className="text-av-blue font-semibold underline hover:text-av-orange">DGCA Pariksha</a>.
                        {' '}The CPL written-paper list and RTR (A) distinction are also summarised in the{' '}
                        <Link href="/commercial-pilot-license-syllabus" className="text-av-blue font-semibold underline hover:text-av-orange">CPL syllabus guide</Link>.
                    </p>
                    <h2 className="text-white/80 font-montserrat font-semibold text-lg mb-4">
                        Dreaming of Becoming a Pilot After 12th?
                    </h2>
                    <p className="text-white/70 max-w-3xl mx-auto text-sm leading-relaxed mb-4">
                        Completing 12th with the required subjects is the educational starting point for the CPL route. It does not create an airline application or guarantee a job.
                    </p>
                    <p className="text-white/70 max-w-3xl mx-auto text-sm leading-relaxed mb-4">
                        However, becoming a commercial pilot involves more than learning to fly. You must meet the eligibility requirements, clear DGCA examinations, complete medical assessments, undergo professional flight training, and obtain a Commercial Pilot Licence (CPL) issued by the Directorate General of Civil Aviation (DGCA).
                    </p>
                    <p className="text-white/60 max-w-3xl mx-auto text-sm leading-relaxed">
                        This guide explains the DGCA eligibility and licensing route after Class 12. Training costs and completion time vary by provider; a licence does not guarantee employment.
                    </p>
                </ScrollReveal>
            </div>

            {/* ── Can You Become a Pilot After 12th? ── */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <ScrollReveal>
                        <div className="section-tag">Getting Started</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue mb-6">
                            Can You Become a Pilot <span className="text-av-orange">After 12th?</span>
                        </h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                            Yes. You can become a pilot after completing Class 12, provided you meet the eligibility requirements set by the DGCA.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                            Confirm the current 10+2 subject and equivalency requirements with the{' '}
                            <Link href="/dgca-computer-number" className="text-av-blue font-semibold hover:underline">DGCA Computer Number qualification process</Link>{' '}
                            before enrolling or applying. Do not assume that a particular board or missing-subject route is accepted.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            A school or cadet programme may set additional admission rules beyond the DGCA licence baseline. Ask for those rules separately before paying an enrolment or deposit.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* ── Step-by-Step Process ── */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-12">
                        <div className="section-tag">The Process</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            What Are the Steps to Become a <span className="text-av-orange">Pilot After Class 12?</span>
                        </h2>
                    </ScrollReveal>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
                        {processSteps.map((step, i) => (
                            <ScrollReveal key={step.num} delay={i * 60}>
                                <div id={`step-${step.num}`} className="card-hover scroll-mt-28 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-av-orange/30 h-full flex flex-col">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-9 h-9 bg-av-blue rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{step.num}</div>
                                        <span className="text-2xl">{step.icon}</span>
                                        <h3 className="font-montserrat font-bold text-av-blue text-sm leading-snug">Step {step.num}: {step.title}</h3>
                                    </div>
                                    <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                                    {step.note && (
                                        <p className="text-av-blue text-xs font-semibold mt-3 mb-1">{step.note}</p>
                                    )}
                                    {step.list && (
                                        <ul className="space-y-1 mt-1">
                                            {step.list.map(li => (
                                                <li key={li} className="flex items-start gap-2 text-gray-500 text-xs leading-relaxed">
                                                    <span className="text-av-orange mt-0.5 flex-shrink-0">•</span><span>{li}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    {step.footnote && (
                                        <p className="text-gray-500 text-xs leading-relaxed mt-3">{step.footnote}</p>
                                    )}
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                    <p className="mt-8 text-center text-sm leading-7 text-gray-600">
                        For the examination process, use the{' '}
                        <Link href="/dgca-pariksha" className="font-semibold text-av-blue underline hover:text-av-orange">DGCA Pariksha guide</Link>
                        {' '}and the{' '}
                        <Link href="/commercial-pilot-license-syllabus" className="font-semibold text-av-blue underline hover:text-av-orange">CPL syllabus and study-material guide</Link>.
                        {' '}For the teaching stage, review{' '}
                        <Link href="/dgca-ground-classes" className="font-semibold text-av-blue underline hover:text-av-orange">DGCA ground classes</Link>.
                    </p>
                    <p className="mt-3 text-center text-xs leading-6 text-gray-500">
                        Before flight training, verify the school and operating base in the{' '}
                        <a href="https://public-prd-dgca.s3.ap-south-1.amazonaws.com/InventoryList/personal/training/pilot/flrTrainOrgs/flyclub.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-av-blue underline hover:text-av-orange">DGCA Approved Flying Training Organisations list</a>.
                        {' '}The list is date-specific and does not establish a provider's current seat or course availability.
                    </p>
                </div>
            </section>

            {/* ── Eligibility ── */}
            <section className="py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <ScrollReveal className="text-center mb-10">
                        <div className="section-tag">Eligibility</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            What Eligibility Requirements Apply to <span className="text-av-orange">CPL Training?</span>
                        </h2>
                        <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm">To begin your pilot journey, you should generally meet the following requirements:</p>
                    </ScrollReveal>

                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        {eligibilityList.map(item => (
                            <ScrollReveal key={item}>
                                <div className="flex items-start gap-3 p-4 bg-av-light rounded-xl border border-av-sky/20">
                                    <span className="text-av-orange mt-0.5 flex-shrink-0">✓</span>
                                    <p className="text-sm text-gray-600">{item}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <ScrollReveal>
                        <p className="text-center text-gray-400 text-xs">Always verify the latest eligibility requirements with DGCA before starting your training.</p>
                        <p className="text-center text-gray-500 text-sm mt-4">
                            For related regulatory reading, see the{' '}
                            <Link href="/student-pilot-license-spl" className="text-av-blue font-semibold hover:underline">Student Pilot Licence guide</Link>
                            {' '}and the{' '}
                            <Link href="/commercial-pilot-license-syllabus" className="text-av-blue font-semibold hover:underline">DGCA syllabus and study-material guide</Link>.
                        </p>
                        <p className="text-center text-gray-500 text-sm mt-3">
                            Also review the{' '}
                            <Link href="/dgca-computer-number" className="text-av-blue font-semibold hover:underline">DGCA Computer Number process</Link>,
                            {' '}the{' '}
                            <Link href="/dgca-class-2-class-1-medical" className="text-av-blue font-semibold hover:underline">DGCA medical guide</Link>,
                            {' '}and the{' '}
                            <Link href="/pilot-training-in-india" className="text-av-blue font-semibold hover:underline">national pilot-training pathway</Link>.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* ── Skills ── */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-12">
                        <div className="section-tag">Skills</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            Skills Every <span className="text-av-orange">Pilot Should Develop</span>
                        </h2>
                        <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm">Successful pilots possess more than technical knowledge. Key skills include:</p>
                    </ScrollReveal>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                        {skillsList.map((item, i) => (
                            <ScrollReveal key={item.label} delay={i * 40}>
                                <div className="card-hover bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-av-orange/30 h-full text-center">
                                    <div className="text-2xl mb-2">{item.icon}</div>
                                    <p className="text-av-blue font-semibold text-xs">{item.label}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <ScrollReveal className="mt-6">
                        <p className="text-center text-gray-500 text-sm">Developing these skills during training contributes to long-term success in the aviation industry.</p>
                    </ScrollReveal>
                </div>
            </section>

            {/* ── Duration ── */}
            <section className="py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <ScrollReveal>
                        <div className="section-tag">Duration</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue mb-5">
                            How Long Does It Take to Become a <span className="text-av-orange">Pilot After 12th?</span>
                        </h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-3">
                            No universal completion period is promised. Timing depends on the selected school’s schedule and aircraft availability, weather, exam progress, and individual training progress. Ask the school for a current estimate and the assumptions behind it.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* ── Cost ── */}
            <section className="py-16 px-4 bg-gray-50">
                <div className="max-w-4xl mx-auto text-center">
                    <ScrollReveal>
                        <div className="section-tag">Training Cost</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue mb-5">
                            What Factors Affect the Cost of <span className="text-av-orange">Pilot Training After Class 12?</span>
                        </h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-3">
                            The overall cost of pilot training depends on several factors, including the flying school, aircraft type, simulator training, accommodation, examination fees, and additional aviation requirements.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Compare each written quote for aircraft availability, instructor and aircraft charges, the number of flying hours, medical and exam costs, and refund or exit terms. No provider should present ground classes as an FTO or claim a guaranteed licence or placement.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed mt-3">
                            Compare what a training quote includes with the{' '}
                            <Link href="/cost-transparency" className="text-av-blue font-semibold underline hover:text-av-orange">pilot-training cost transparency guide</Link>,
                            and review the{' '}
                            <Link href="/courses/cpl" className="text-av-blue font-semibold underline hover:text-av-orange">CPL ground-course scope</Link>
                            separately from partner-school flight training.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* ── Career Opportunities ── */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-12">
                        <div className="section-tag">Careers</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            Which Careers May a <span className="text-av-orange">CPL Holder Pursue?</span>
                        </h2>
                        <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm">After obtaining a Commercial Pilot Licence, pilots can pursue careers in:</p>
                    </ScrollReveal>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
                        {careerList.map((item, i) => (
                            <ScrollReveal key={item} delay={i * 50}>
                                <div className="card-hover bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-av-orange/30 h-full text-center">
                                    <p className="font-montserrat font-bold text-av-blue text-sm">{item}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <ScrollReveal>
                        <p className="text-center text-gray-500 text-sm max-w-3xl mx-auto">As pilots gain experience and additional qualifications, they can progress to senior roles, including airline captain and flight instructor.</p>
                        <p className="text-center text-gray-500 text-sm max-w-3xl mx-auto mt-3">
                            An airline job depends on separate selection and training requirements. Read the{' '}
                            <Link href="/commercial-pilot-license-salary" className="text-av-blue font-semibold underline hover:text-av-orange">evidence-based commercial pilot salary guide</Link>{' '}
                            for what can and cannot be established before accepting employment terms.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* ── Why Choose We One Aviation ── */}
            <section className="py-20 px-4 bg-gradient-to-br from-av-blue via-av-navy to-av-blue">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-10">
                        <div className="section-tag">Why We One Aviation</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-white">
                            Why Choose <span className="text-av-orange">We One Aviation?</span>
                        </h2>
                        <p className="text-white/70 mt-3 max-w-3xl mx-auto text-sm leading-relaxed">
                            We One Aviation teaches DGCA ground subjects from its Dwarka classroom and offers online batches to students outside Delhi. Flight training is arranged with partner flying schools and takes place at the selected school; the academy does not operate a flying school or guarantee a licence or job.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <div className="glass rounded-2xl p-8">
                            <h3 className="font-montserrat font-bold text-white text-lg mb-6 text-center">What We Offer</h3>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {offerList.map(item => (
                                    <div key={item} className="flex items-start gap-2 text-white/80 text-sm">
                                        <span className="text-av-orange mt-0.5 flex-shrink-0">✓</span><span>{item}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-white/60 text-xs text-center mt-6">The academy's role is ground-subject preparation and pathway counselling. It does not issue licences, employ airline pilots or guarantee a training outcome.</p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ── Start Your Journey CTA ── */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <ScrollReveal>
                        <div className="section-tag">Get Started</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue mb-5">
                            Start Your <span className="text-av-orange">Pilot Journey Today</span>
                        </h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-3">
                            Choosing to become a pilot after 12th starts a regulated education, examination and flight-training process. Check each stage against DGCA rules and obtain a written quote before enrolling.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Whether you are confirming eligibility or comparing DGCA ground preparation, use the dedicated guides for medicals, computer numbers, examinations and CPL training.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Contact We One Aviation to discuss classroom or online ground-class access, not guaranteed examination clearance or airline employment.
                        </p>
                        <Link href="/contact" className="inline-block bg-av-orange text-white px-8 py-3 rounded-full font-semibold hover:bg-av-blue transition-all text-sm">
                            Contact We One Aviation →
                        </Link>
                    </ScrollReveal>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-4xl mx-auto">
                    <ScrollReveal className="text-center mb-12">
                        <div className="section-tag">FAQs</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            Frequently Asked <span className="text-av-orange">Questions</span>
                        </h2>
                    </ScrollReveal>

                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <ScrollReveal key={faq.q} delay={i * 60}>
                                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                                    <h3 className="font-montserrat font-bold text-av-blue text-sm mb-2">{i + 1}. {faq.q}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

        </Layout>
    );
}