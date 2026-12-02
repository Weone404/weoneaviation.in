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
        desc: 'The first step is successfully completing your higher secondary education. Students aspiring to become commercial pilots should have studied Physics and Mathematics, as these subjects are generally required for CPL eligibility.',
    },
    {
        num: '2',
        icon: '🔢',
        title: 'Obtain a DGCA Computer Number',
        desc: 'A DGCA Computer Number is required before appearing for DGCA theory examinations. This unique identification number allows candidates to register for examinations and continue the licensing process.',
    },
    {
        num: '3',
        icon: '🩺',
        title: 'Clear DGCA Medical Examination',
        desc: 'Medical fitness is one of the most important requirements for pilot training.',
        note: 'You must undergo:',
        list: ['DGCA medical examination'],
        footnote: 'These medical assessments evaluate vision, hearing, cardiovascular health, neurological fitness, and overall physical condition to ensure candidates meet aviation medical standards.',
    },
    {
        num: '4',
        icon: '📚',
        title: 'Join DGCA Ground Classes',
        desc: 'Ground school prepares students for DGCA theory examinations and builds the academic foundation required for professional flying.',
        note: 'Core subjects include:',
        list: ['Air Navigation', 'Aviation Meteorology', 'Air Regulations', 'Technical General', 'Technical Specific'],
        footnote: 'RTR (A) is prepared and examined separately from the five DGCA written papers. Ask each provider which study materials, assessments, and revision support are included.',
    },
    {
        num: '5',
        icon: '📝',
        title: 'Pass DGCA Theory Examinations',
        desc: 'Candidates must clear the required DGCA theory papers before obtaining a Commercial Pilot Licence.',
        footnote: 'Consistent preparation, structured study plans, and practice examinations significantly improve success rates.',
    },
    {
        num: '6',
        icon: '🛩️',
        title: 'Join a DGCA Flying Training Organization (FTO)',
        desc: 'After completing the initial academic requirements, students enroll in a DGCA flying school to begin practical flight training.',
        note: 'During this phase, students learn:',
        list: ['Aircraft familiarization', 'Pre-flight inspections', 'Aircraft handling', 'Take-off procedures', 'Navigation flights', 'Instrument flying', 'Emergency procedures', 'Cross-country flying', 'Night flying', 'Radio communication'],
        footnote: 'The selected flying training organisation sets the aircraft, instructor availability, training schedule, and any simulator use. Confirm these details and the written terms directly with the school.',
    },
    {
        num: '7',
        icon: '⏱️',
        title: 'Complete the Required Flying Hours',
        desc: 'To qualify for a Commercial Pilot Licence (CPL), students must complete the flying hours prescribed by the DGCA. These hours include dual instruction, solo flying, cross-country flights, instrument training, and night flying, helping pilots gain practical experience under different operating conditions.',
    },
    {
        num: '8',
        icon: '🪪',
        title: 'Obtain Your Commercial Pilot Licence (CPL)',
        desc: 'After successfully completing the required flight training, DGCA examinations, medical assessments, and flying hour requirements, candidates can apply for their Commercial Pilot Licence.',
        footnote: 'The CPL allows pilots to pursue professional flying careers with airlines, charter operators, cargo companies, and other aviation organizations.',
    },
];

const eligibilityList = [
    'Completion of Class 12 from a recognized board',
    'Physics and Mathematics at the 10+2 level \u2014 the subjects are the gate, not the board. CBSE and ICSE candidates meet it identically, and neither needs an equivalence certificate; only international-board candidates do. Worth knowing before you drop a subject: an Aircraft Maintenance Engineer needs Physics, Chemistry AND Mathematics, so dropping Chemistry closes that route while leaving the pilot route open.',
    'Minimum age as prescribed by DGCA for licence requirements',
    'Valid DGCA medical fitness',
    'English language proficiency',
    'Successful completion of DGCA examinations and flight training',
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
        a: 'Yes. Students who complete Class 12 and meet DGCA eligibility requirements can begin the process of becoming a commercial pilot.',
    },
    {
        q: 'Which subjects are required to become a pilot after 12th?',
        a: 'Physics and Mathematics are generally required for Commercial Pilot Licence (CPL) eligibility in India.',
    },
    {
        q: 'How long does it take to become a commercial pilot?',
        a: 'There is no single end-to-end duration. Examination progress, aircraft availability, weather, and the selected flying school all affect the timeline; confirm the schedule directly with the school.',
    },
    {
        q: 'Is NEET or JEE required to become a pilot?',
        a: 'No. Admission to commercial pilot training does not require NEET or JEE. Candidates must meet DGCA eligibility criteria and complete the required training.',
    },
    {
        q: 'What is the first step to becoming a pilot after 12th?',
        a: 'The first step is completing Class 12, meeting DGCA eligibility requirements, and starting your ground training and medical certification process.',
    },
];

// ─── Component ────────────────────────────────────────────────────────────────

const LAST_UPDATED = 'October 31, 2026';
const LAST_UPDATED_ISO = '2026-10-31';

const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to become a pilot after Class 12 in India',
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
            title="How to Become a Pilot After 12th | We One Aviation"
            description="See the India route after Class 12: required subjects, DGCA medicals and exams, flight training, and CPL rules. We teach ground subjects in Dwarka and online."
        >
            <StructuredData data={[howToSchema, articleSchema, generateFAQSchema(faqs)]} />

            {/* ── Hero Banner ── */}
            <div className="bg-gradient-to-br from-av-blue via-av-navy to-av-blue py-20 px-4 text-center">
                <ScrollReveal>
                    <div className="section-tag">Pilot Career Guide</div>
                    <h1 className="font-montserrat text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
                        How to Become a Pilot After 12th in India – Complete Step-by-Step Guide
                    </h1>

                    {/* Direct answer. Written to stand alone if extracted. */}
                    <p className="text-gray-700 leading-relaxed mb-6 text-base">
                        After Class 12 with Physics and Mathematics, the route to flying commercially in India is a Student Pilot Licence at 16, then the DGCA written examinations, then a Commercial Pilot Licence at 18 with 200 hours of flight time. The Aircraft Rules, 1937, Schedule II sets each requirement.
                    </p>

                    <p className="text-gray-500 text-xs mb-8">{`Last updated: ${LAST_UPDATED}`}</p>

                    <h2 className="font-montserrat text-xl font-bold text-av-blue mb-3">What does the Aircraft Rules, 1937 require for a CPL?</h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        The requirements below are set by the Aircraft Rules, 1937 (continued in force by section 43(2) of the Bharatiya Vayuyan Adhiniyam, 2024), Schedule II, Section J. They apply to a Commercial Pilot&rsquo;s Licence (Aeroplanes) and hold wherever the training is done.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-gray-200 mb-6">
                        <table className="w-full text-sm">
                            <caption className="sr-only">CPL (Aeroplanes) eligibility, Aircraft Rules 1937 Schedule II Section J</caption>
                            <thead>
                                <tr className="bg-av-blue text-white">
                                    <th scope="col" className="p-3 text-left text-xs font-semibold">Requirement</th>
                                    <th scope="col" className="p-3 text-left text-xs font-semibold">What Schedule II requires</th>
                                    <th scope="col" className="p-3 text-left text-xs font-semibold">Clause</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="bg-white">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Minimum age</th>
                                    <td className="p-3 text-gray-600 text-xs">Not less than 18 years on the date of application</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(a)</td>
                                </tr>
                                <tr className="bg-gray-50">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Educational qualification</th>
                                    <td className="p-3 text-gray-600 text-xs">Class Ten plus Two, or equivalent, with Physics and Mathematics from a recognised Board or University</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(b)</td>
                                </tr>
                                <tr className="bg-white">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Medical fitness</th>
                                    <td className="p-3 text-gray-600 text-xs">Certificate of physical fitness from an approved Medical Board, against the standards notified by the Director-General under Rule 39B</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(c)</td>
                                </tr>
                                <tr className="bg-gray-50">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Written examination</th>
                                    <td className="p-3 text-gray-600 text-xs">Air Regulations, Air Navigation, Meteorology, and Aircraft and Engines, plus a Signals (practical) examination for interpretation of aural and visual signals</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(d)</td>
                                </tr>
                                <tr className="bg-white">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Radio telephony</th>
                                    <td className="p-3 text-gray-600 text-xs">A current Flight Radio Telephone Operator’s Licence for operating radio telephone apparatus on board an aircraft</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(g)</td>
                                </tr>
                                <tr className="bg-gray-50">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Skill test</th>
                                    <td className="p-3 text-gray-600 text-xs">Competency demonstrated to an examiner on the type applied for, within the six months preceding the application</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(h)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className="font-montserrat text-xl font-bold text-av-blue mb-3">CPL flight-time requirement</h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        Paragraph 1(e) of Section J sets the flying experience. The 200 hours is a total; the rows beneath it are minimums that sit inside that total, not additions to it.
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-gray-200 mb-6">
                        <table className="w-full text-sm">
                            <caption className="sr-only">CPL (Aeroplanes) flight-time requirement, Schedule II Section J paragraph 1(e)</caption>
                            <thead>
                                <tr className="bg-av-blue text-white">
                                    <th scope="col" className="p-3 text-left text-xs font-semibold">Component</th>
                                    <th scope="col" className="p-3 text-left text-xs font-semibold">What Schedule II requires</th>
                                    <th scope="col" className="p-3 text-left text-xs font-semibold">Clause</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="bg-white">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Total flight time</th>
                                    <td className="p-3 text-gray-600 text-xs">Not less than 200 hours as pilot of an aeroplane, completed within the five years immediately preceding the application</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(e)</td>
                                </tr>
                                <tr className="bg-gray-50">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Pilot-in-command</th>
                                    <td className="p-3 text-gray-600 text-xs">Not less than 100 hours, of which not less than 15 hours in the six months immediately preceding the application</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(e)(i)</td>
                                </tr>
                                <tr className="bg-white">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Cross-country as PIC</th>
                                    <td className="p-3 text-gray-600 text-xs">Not less than 20 hours, including one cross-country flight of not less than 300 nautical miles with full-stop landings at two different aerodromes</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(e)(ii)</td>
                                </tr>
                                <tr className="bg-gray-50">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Instrument time</th>
                                    <td className="p-3 text-gray-600 text-xs">Not less than 10 hours, of which not more than 5 hours may be on an approved simulator</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(e)(iii)</td>
                                </tr>
                                <tr className="bg-white">
                                    <th scope="row" className="p-3 text-av-blue font-semibold text-xs text-left">Night flying</th>
                                    <td className="p-3 text-gray-600 text-xs">Not less than 5 hours, including at least 10 take-offs and 10 landings as pilot-in-command (sole manipulator of the controls), within the preceding six months</td>
                                    <td className="p-3 text-av-orange font-semibold text-xs whitespace-nowrap">1(e)(iv)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-gray-500 text-xs mb-10">
                        A holder of a Commercial Pilot&rsquo;s Licence (Helicopters) or Airline Transport Pilot&rsquo;s Licence (Helicopters) with not less than 1,000 hours as pilot-in-command of a helicopter has the 200-hour requirement reduced to 100 hours, under the proviso to paragraph 1(e).
                    </p>
                    <h2 className="text-white/80 font-montserrat font-semibold text-lg mb-4">
                        Dreaming of Becoming a Pilot After 12th?
                    </h2>
                    <p className="text-white/70 max-w-3xl mx-auto text-sm leading-relaxed mb-4">
                        If you've just completed your 12th grade and dream of flying commercial aircraft, you're already at the right stage to begin your aviation journey. Becoming a pilot is one of the most respected and rewarding career paths, offering opportunities to travel the world, work with leading airlines, and enjoy excellent career growth.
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
                            Students who have studied Physics and Mathematics in Class 12 can directly pursue commercial pilot training. If you did not have these subjects in school, you can still become eligible by completing Physics and Mathematics through recognized open schooling or equivalent qualifications accepted under DGCA regulations.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Starting your pilot training soon after 12th allows you to complete your licence earlier and begin your aviation career at a younger age.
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
                                <div className="card-hover bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-av-orange/30 h-full flex flex-col">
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
                            Prospective students should evaluate the quality of training, instructor experience, infrastructure, and career support when comparing pilot training programs.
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
                            <p className="text-white/60 text-xs text-center mt-6">Our objective is to help students prepare confidently for DGCA examinations and take the next step toward a successful career in aviation.</p>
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
                            Choosing to become a pilot after 12th is the beginning of an exciting and rewarding career. With the right guidance, structured training, and dedication, you can achieve your dream of flying professionally.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Whether you're exploring aviation for the first time or ready to start your Commercial Pilot Licence journey, We One Aviation is here to support you at every stage.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Contact We One Aviation today to learn more about pilot training, DGCA ground classes, admission guidance, and the pathway to becoming a commercial pilot after 12th.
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