import Link from 'next/link';
import Layout from '../components/Layout';
import StructuredData from '../components/StructuredData';
import { generateFAQSchema } from '../lib/schema';
import {
    PARIKSHA,
} from '../lib/facts';

const CANONICAL = 'https://weoneaviation.in/dgca-pariksha';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function longDate(iso) {
    const [year, month, day] = iso.split('-');
    return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

const CHECKED_ON = longDate(PARIKSHA.verifiedOn);

const faqItems = [
    {
        q: 'What is DGCA Pariksha?',
        a: 'DGCA Pariksha is the official DGCA examination portal operated for flight-crew and other eligible examination candidates. It supports candidate registration, examination application, admit-card information and published results. It is separate from eGCA, which handles licensing and other regulatory services.',
    },
    {
        q: 'How do I log in to DGCA Pariksha?',
        a: 'Open the official DGCA Pariksha portal, select Candidate Login under the relevant category, enter the registered User ID or computer number and password, complete the portal security check and submit. Use the portal Help Desk or recovery option for password or account problems.',
    },
    {
        q: 'Is a DGCA Computer Number required before I apply for DGCA exams?',
        a: 'A Computer Number is the DGCA examination identity used to register and book flight-crew examinations. Obtain or verify the applicable Computer Number through the official Computer Number process before applying for examination sessions.',
    },
    {
        q: 'How do I register for DGCA Pariksha?',
        a: 'A new flight-crew candidate should use NEW Candidate Registration and follow the current DGCA Pariksha instructions. Candidates with an older UDAAN-era record should use the OLD Candidate Registration route. Complete the registration details and document upload only through the official portal.',
    },
    {
        q: 'What is the difference between DGCA Pariksha and eGCA?',
        a: 'DGCA Pariksha is the examination portal used for registration, examination booking and results. eGCA is the broader e-governance system used for licensing, medical and logbook-related regulatory processes. The services should not be treated as interchangeable.',
    },
    {
        q: 'How do I apply for a DGCA examination?',
        a: 'During an open application window, log in to the official Pariksha candidate dashboard, choose the applicable category and paper, review the options and application details, pay only through the authorised payment route stated on the portal and verify the final application status.',
    },
    {
        q: 'How do I find the written papers for a CPL?',
        a: 'Check the current Aircraft Rules/Schedule II information and the DGCA Pariksha or CPL syllabus/source guide for the applicable written-paper list. Third-party subject counts can include RTR (A), medical or other requirements and should not be treated as the DGCA written-paper list.',
    },
    {
        q: 'How do I check the DGCA examination pass requirements?',
        a: 'Pass requirements depend on the examination and licence category. Check the current Civil Aviation Requirement and current DGCA Pariksha notice rather than relying on a permanent percentage or a coaching-site summary.',
    },
    {
        q: 'How do I check examination dates and admit cards?',
        a: 'Use the Notice Board and Candidate Login sections on the official DGCA Pariksha portal. Session dates, venue notices and admit-card availability are published by DGCA through the portal; do not rely on an old date or a third-party calendar without checking the current notice.',
    },
    {
        q: 'Where can I check DGCA examination results?',
        a: 'Check the Pilot Notice Board or the Candidate Login section on the official DGCA Pariksha portal for current result declarations. Match the result to the correct Computer Number and examination session.',
    },
];

const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${CANONICAL}/#article`,
    headline: 'DGCA Pariksha: Login, Registration and Examination Guide',
    description: 'Official-portal guidance for DGCA Pariksha registration, login, examination application, results and pilot examination preparation.',
    inLanguage: 'en-IN',
    dateModified: '2026-12-24',
    mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
    publisher: {
        '@type': 'EducationalOrganization',
        name: 'We One Aviation',
        url: 'https://weoneaviation.in/',
    },
};

const officialPortal = 'https://pariksha.dgca.gov.in/home';

const sources = [
    ['DGCA Pariksha official portal', 'https://pariksha.dgca.gov.in/home'],
    ['Aircraft Rules, 1937 — official DGCA rules inventory', 'https://www.dgca.gov.in/digigov-portal/?page=jsp/dgca/InventoryList/headerblock/aircraftRules/aircraftRules.html'],
    ['Radio Telephone Operator Rules, 2025 — G.S.R. 413(E), 25 June 2025', 'https://www.dgca.gov.in/digigov-portal/'],
    ['Programme of Examinations 2026', PARIKSHA.sources[3].url],
    ['Flight Crew Computer Number Registration FAQ', PARIKSHA.sources[0].url],
    ['Flight Crew User Manual, Issue III, Rev. 0', PARIKSHA.sources[1].url],
    ['Reasons for rejection of computer number applications', PARIKSHA.sources[2].url],
];

const steps = [
    'Open the official DGCA Pariksha portal and select the service for your category.',
    'For a first application, use NEW Candidate Registration. Use OLD Candidate Registration only if you hold an older UDAAN-era record.',
    'Enter the basic details exactly as they appear on the controlling Class 10 document and verify the registered contact details.',
    'Complete the required profile, document uploads and preview before Final Submit.',
    'For examination booking, log in during an open application window and verify the category, paper, centre choices and fee before final submission.',
];

const loginChecks = [
    'Confirm that the User ID or Computer Number and password belong to the active candidate profile.',
    'Complete the portal security check and use the official recovery or Help Desk links if login is blocked.',
    'Check the official Notice Board for current sessions, admit cards, venue notices and result declarations.',
    'Do not submit payment or personal documents through a copied, unofficial or third-party portal.',
];

const troubleshooting = [
    ['Cannot log in', 'Verify the User ID, password and security check. Use the official recovery and Help Desk options; do not create a duplicate profile to bypass a locked account.'],
    ['Computer Number not linked', 'Confirm the category and details in the candidate profile and complete the applicable manual or DigiLocker route. Use the official Computer Number guide for document requirements.'],
    ['Application marked pending or rejected', 'Read the rejection reason sent to the registered address and follow the official compliance process. An incomplete or basic-detail mismatch may require partial correction or a fresh application.'],
    ['Payment deducted or pending', 'Do not immediately pay again. Check the official transaction and application status, retain the transaction reference, and use the official help route before the closing window ends.'],
    ['Admit card unavailable', 'Check the current notice board and Candidate Login area for availability. Confirm that the application is fully submitted and that the official notice applies to the selected session.'],
    ['Result not visible', 'Check the correct Pilot Notice Board declaration or the candidate result section for the applicable session and Computer Number.'],
];

export default function DGCAParikshaPage() {
    return (
        <Layout
            title="DGCA Pariksha Login, Registration and Exam Guide"
            description="Use DGCA Pariksha safely: find official portal login, registration, Computer Number, exam application, schedule, admit card and result guidance."
            canonical="/dgca-pariksha"
            includeDefaultFAQs={false}
            solidNavbar
            tickerInFlow
        >
            <StructuredData data={[articleSchema, generateFAQSchema(faqItems)]} />

            <article className="mx-auto max-w-5xl px-4 py-12 md:py-16">
                <header className="mb-8 border-b border-gray-200 pb-8">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-av-orange">Official Pilot Exam Portal Guide</p>
                    <h1 className="font-montserrat text-3xl font-black leading-tight text-av-blue md:text-5xl">
                        DGCA Pariksha: Login, Registration and Examination Guide
                    </h1>
                    <p className="mt-6 text-base leading-7 text-gray-700">
                        DGCA Pariksha is the official DGCA online examination system used for flight-crew and other Central Examination Organisation services. It is where candidates check notices, register or log in, apply for open examination sessions and view current result declarations.
                    </p>
                    <p className="mt-4 text-base leading-7 text-gray-700">
                        We One Aviation is an educational provider, not the DGCA and not the operator of the Pariksha portal. Use the links and official notices on this page to verify the service yourself, then use our guides for preparation and registration planning.
                    </p>
                    <a
                        href={officialPortal}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex rounded-full bg-av-orange px-6 py-3 text-sm font-bold text-white hover:bg-av-blue"
                    >
                        Open Official DGCA Pariksha Portal
                    </a>
                    <p className="mt-3 text-xs text-gray-500">
                        Portal information checked against official DGCA sources on {CHECKED_ON}. Session dates and portal notices change; confirm the current notice on DGCA Pariksha.
                    </p>
                </header>

                <section className="py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">What is DGCA Pariksha used for?</h2>
                    <p className="text-sm leading-7 text-gray-700">
                        The portal provides centralised examination administration for flight-crew and other examination categories. It is used for candidate identity, examination registration, application status, notices, admit-card information and results. It should not be confused with eGCA, which is used for broader licensing and regulatory workflows.
                    </p>
                    <div className="mt-6 grid gap-5 md:grid-cols-2">
                        <div className="rounded-xl bg-gray-50 p-5">
                            <h3 className="mb-3 font-bold text-av-blue">DGCA Pariksha</h3>
                            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
                                <li>Candidate registration and login</li>
                                <li>Written and oral examination applications</li>
                                <li>Current session notices and public declarations</li>
                                <li>Admit-card and result information</li>
                            </ul>
                        </div>
                        <div className="rounded-xl bg-gray-50 p-5">
                            <h3 className="mb-3 font-bold text-av-blue">eGCA</h3>
                            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
                                <li><Link className="font-semibold text-av-orange underline" href="/egca-login">eGCA login and licensing workflows</Link></li>
                                <li>Medical assessments and regulatory records</li>
                                <li>Electronic logbooks and licence applications</li>
                                <li>Rating and licence-related processes</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">How do I access DGCA Pariksha login?</h2>
                    <ol className="list-decimal space-y-3 pl-6 text-sm leading-7 text-gray-700">
                        {loginChecks.map((item, index) => (
                            <li key={item}>{index === 0 ? <>{item}</> : item}</li>
                        ))}
                    </ol>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">How to register and obtain a Computer Number</h2>
                    <p className="mb-4 text-sm leading-7 text-gray-700">
                        Flight-crew candidates need a DGCA Computer Number for the examination process. The route depends on whether the candidate is using DigiLocker, manual document verification or an older candidate record.
                    </p>
                    <ol className="list-decimal space-y-3 pl-6 text-sm leading-7 text-gray-700">
                        {steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                    <p className="mt-5 rounded-xl bg-gray-50 p-4 text-sm leading-7 text-gray-700">
                        Read the <Link className="font-semibold text-av-orange underline" href="/dgca-computer-number">DGCA Computer Number guide</Link> for DigiLocker and manual-route documents, Board Verification Certificates, rejection reasons and file specifications. DGCA also publishes the current Computer Number FAQ and User Manual on the portal.
                    </p>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">How to apply for a DGCA examination</h2>
                    <p className="text-sm leading-7 text-gray-700">
                        Check the official Notice Board before planning an application. When a flight-crew application window is open, log in, confirm the examination category and paper, review all application details, complete the authorised payment route and verify the final status.
                    </p>
                    <div className="mt-5 grid gap-4 md:grid-cols-3">
                        <div className="rounded-xl border border-gray-200 p-4">
                            <h3 className="mb-2 font-bold text-av-blue">Before application</h3>
                            <p className="text-sm leading-6 text-gray-700">Confirm the Computer Number, profile status and current session notice.</p>
                        </div>
                        <div className="rounded-xl border border-gray-200 p-4">
                            <h3 className="mb-2 font-bold text-av-blue">During application</h3>
                            <p className="text-sm leading-6 text-gray-700">Check category, paper, centre options and submitted details before final payment.</p>
                        </div>
                        <div className="rounded-xl border border-gray-200 p-4">
                            <h3 className="mb-2 font-bold text-av-blue">After application</h3>
                            <p className="text-sm leading-6 text-gray-700">Verify Paid/Submitted status and keep the acknowledgement or transaction reference.</p>
                        </div>
                    </div>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">DGCA examination fees and payment status</h2>
                    <p className="mb-4 text-sm leading-7 text-gray-700">
                        This page does not publish a permanent examination-fee amount. Fees and payment conditions can change by session and examination category. Before paying, open the current DGCA Pariksha Notice Board and the applicable official public notice or examination application screen.
                    </p>
                    <p className="text-sm leading-7 text-gray-700">
                        Payment is completed through the authorised process displayed inside DGCA Pariksha or the linked government payment system. Retain the final application status and transaction acknowledgement rather than relying on a deducted-bank-balance indicator alone.
                    </p>
                    <p className="mt-4 text-xs leading-6 text-gray-500">
                        <a href="https://pariksha.dgca.gov.in/home" target="_blank" rel="noopener noreferrer" className="font-semibold text-av-orange underline">Check the current DGCA Pariksha Notice Board</a>{' '}
                        and the Programme of Examinations notice before relying on any fee or session figure.
                    </p>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">Admit cards and examination results</h2>
                    <p className="text-sm leading-7 text-gray-700">
                        Admit-card availability, venue details and result declarations are published through the DGCA Pariksha portal. Check the Pilot Notice Board or Candidate Login for the exact session rather than relying on a fixed download date. Match the candidate name, Computer Number, paper, venue and examination session before using an admit card or result document.
                    </p>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">CPL written papers and RTR (A)</h2>
                    <p className="mb-4 text-sm leading-7 text-gray-700">
                        Confirm the current CPL written-paper list in Aircraft Rules, 1937, Schedule II and in the DGCA syllabus/source guide. A CPL candidate should not assume that a third-party subject count is the controlling list.
                    </p>
                    <p className="mb-4 text-xs leading-6 text-gray-500">
                        Official source: <a href="https://www.dgca.gov.in/digigov-portal/?page=jsp/dgca/InventoryList/headerblock/aircraftRules/aircraftRules.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-av-orange underline">DGCA Aircraft Rules inventory</a>
                        {' '}and <Link href="/commercial-pilot-license-syllabus" className="font-semibold text-av-orange underline">We One Aviation's CPL syllabus/source guide</Link>.
                    </p>
                    <p className="mt-4 text-sm leading-7 text-gray-700">
                        RTR (A) has separate radio-telephony examination requirements. Check the current DGCA RTR rules and the Pariksha notice for applicability and booking information rather than adding it to the DGCA written-paper list.
                    </p>
                    <p className="mt-3 text-sm leading-7 text-gray-700">
                        Pass requirements, paper validity and oral thresholds depend on the applicable licence category and current regulation. Check the cited Aircraft Rules and the current Civil Aviation Requirements rather than applying one percentage to every examination.
                    </p>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">Common DGCA Pariksha problems</h2>
                    <div className="overflow-x-auto rounded-xl border border-gray-200">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead>
                                <tr className="bg-av-blue text-white">
                                    <th className="p-3">Issue</th>
                                    <th className="p-3">Safe response</th>
                                </tr>
                            </thead>
                            <tbody>
                                {troubleshooting.map(([issue, response]) => (
                                    <tr key={issue} className="border-b border-gray-200 odd:bg-white even:bg-gray-50">
                                        <td className="p-3 align-top font-semibold text-av-blue">{issue}</td>
                                        <td className="p-3 align-top text-gray-700">{response}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">How to prepare for DGCA written examinations</h2>
                    <p className="text-sm leading-7 text-gray-700">
                        Start with the subject list and published study material, identify the DGCA source boundary for each subject, practise timed calculations and scenario questions, and review mistakes rather than relying on memorised answer sets.
                    </p>
                    <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-gray-700">
                        <li><Link className="font-semibold text-av-orange underline" href="/dgca-ground-classes">DGCA ground classes</Link> for structured subject preparation.</li>
                        <li><Link className="font-semibold text-av-orange underline" href="/commercial-pilot-license-syllabus">CPL syllabus and official study-material guide</Link> for paper and source guidance.</li>
                        <li><Link className="font-semibold text-av-orange underline" href="/dgca-computer-number">DGCA Computer Number guide</Link> before the examination application.</li>
                        <li><Link className="font-semibold text-av-orange underline" href="/how-to-become-a-pilot-after-12th">Complete pilot pathway after 12th</Link> for the wider licence process.</li>
                    </ul>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">Official DGCA sources</h2>
                    <ul className="space-y-2 text-sm leading-7">
                        {sources.map(([label, url]) => (
                            <li key={label}>
                                <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-av-orange underline">{label}</a>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-xs leading-6 text-gray-500">
                        This page is an educational guide. For live registration windows, fees, forms, admit cards and results, use the official DGCA portal and notices as the controlling source.
                    </p>
                </section>

                <section className="border-t border-gray-100 py-8">
                    <h2 className="mb-4 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">Preparing with We One Aviation</h2>
                    <p className="text-sm leading-7 text-gray-700">
                        We One Aviation provides DGCA ground-subject teaching and online or classroom preparation. It does not operate DGCA Pariksha, allot Computer Numbers, conduct DGCA examinations or issue licences.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <Link href="/dgca-ground-classes" className="rounded-full bg-av-orange px-6 py-3 text-sm font-bold text-white hover:bg-av-blue">DGCA Ground Classes</Link>
                        <Link href="/contact" className="rounded-full border border-av-blue px-6 py-3 text-sm font-bold text-av-blue hover:bg-av-blue hover:text-white">Discuss Preparation</Link>
                    </div>
                </section>

                <section className="border-t border-gray-100 py-10" aria-labelledby="pariksha-faq">
                    <h2 id="pariksha-faq" className="mb-6 font-montserrat text-2xl font-bold text-av-blue md:text-3xl">Frequently Asked Questions</h2>
                    <div className="space-y-5">
                        {faqItems.map(({ q, a }) => (
                            <section key={q}>
                                <h3 className="font-bold text-av-blue">{q}</h3>
                                <p className="mt-1 text-sm leading-7 text-gray-700">{a}</p>
                            </section>
                        ))}
                    </div>
                </section>
            </article>
        </Layout>
    );
}
