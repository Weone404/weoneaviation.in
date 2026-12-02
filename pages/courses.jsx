import Layout from '../components/Layout';
import HeroSlider from '../components/HeroSlider';
import ScrollReveal from '../components/ScrollReveal';
import Link from 'next/link';
import { CPL_HOURS } from '../lib/facts';

// ─── Data ────────────────────────────────────────────────────────────────────

const heroSlides = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80',
        tag: 'We One Aviation Academy',
        title: 'Pilot Training',
        highlight: 'Courses & Programs',
        sub: 'DGCA ground classes, CPL and PPL pathway guidance, plus resources for comparing partner flying-school options.',
    },
];

const stats = [
    { num: '1', label: 'Physical classroom: Dwarka', icon: '📍' },
    { num: 'DGCA', label: 'Ground-subject preparation', icon: '📚' },
];

const courses = [
    {
        id: 'cpl',
        tag: 'Most Popular',
        tagColor: 'bg-av-orange',
        icon: '✈️',
        title: 'Commercial Pilot License (CPL)',
        subtitle: 'Fly for airlines professionally',
        duration: 'Varies by student progress and flying-school schedule',
        hours: `${CPL_HOURS.total}-hour total for the CPL licence`,
        eligibility: 'See current CPL eligibility rules',
        fee: 'Request current written quotes from the academy and flying school',
        authority: 'DGCA India',
        highlights: [
            'DGCA ground-subject teaching and exam preparation',
            'Partner-school flight training is arranged and quoted separately',
            'Airline interview preparation and career guidance',
        ],
        href: '/commercial-pilot-license',
        ctaLabel: 'Explore CPL Course →',
        bg: 'from-av-blue to-av-navy',
    },
    {
        id: 'ppl',
        tag: 'Beginner Friendly',
        tagColor: 'bg-green-500',
        icon: '🛩️',
        title: 'Private Pilot Licence (PPL) Guide',
        subtitle: 'Understand the licence and compare provider options',
        duration: 'Confirm the selected school’s current schedule',
        hours: 'Confirm DGCA requirements and the school’s plan',
        eligibility: 'Check current DGCA PPL requirements',
        fee: 'Request a current written quote from the relevant provider',
        authority: 'DGCA India',
        highlights: [
            'Understand the PPL licensing and training pathway',
            'Flight training is completed with a selected flying school',
            'Confirm current facilities, schedule and terms directly',
        ],
        href: '/ppl-full-form',
        ctaLabel: 'Explore PPL Guide →',
        bg: 'from-slate-700 to-slate-900',
    },
    {
        id: 'dgca',
        tag: 'Ground Training',
        tagColor: 'bg-blue-500',
        icon: '📚',
        title: 'DGCA Ground Classes',
        subtitle: 'Crack DGCA exams with expert guidance',
        duration: 'Confirm the current batch schedule',
        hours: 'Not applicable; ground-class schedule varies',
        eligibility: 'Confirm course-entry terms with the academy',
        fee: 'Contact the academy for current fees and availability',
        authority: 'DGCA India',
        highlights: [
            'Air Navigation, Meteorology, Air Regulations',
            'Technical General & Technical Specific',
            'RTR (Radio Telephony) preparation',
            'Mock tests, past papers & doubt sessions',
        ],
        href: '/dgca-ground-classes',
        ctaLabel: 'Explore Ground Classes →',
        bg: 'from-indigo-700 to-indigo-900',
    },
    {
        id: 'usa',
        tag: 'International',
        tagColor: 'bg-red-500',
        icon: '🇺🇸',
        title: 'USA Flight-Training Guide',
        subtitle: 'Review the flying-school route and verify current provider details',
        duration: 'Varies by selected flying school',
        hours: 'Confirm current requirements with the regulator and school',
        eligibility: 'Confirm local rules, school terms and visa requirements',
        fee: 'Request a current written quote from the selected flying school',
        authority: 'FAA (USA)',
        highlights: [
            'Review the FAA PPL and CPL licensing route',
            'Compare current facilities and training terms with schools',
            'Check applicable DGCA licence-conversion requirements',
            'Confirm visa requirements independently',
        ],
        href: '/flying-school/usa',
        ctaLabel: 'Explore USA Guide →',
        bg: 'from-red-800 to-red-950',
    },
    {
        id: 'southafrica',
        tag: 'International',
        tagColor: 'bg-yellow-500',
        icon: '🇿🇦',
        title: 'South Africa Flight-Training Guide',
        subtitle: 'Review the flying-school route and verify current provider details',
        duration: 'Varies by selected flying school',
        hours: 'Confirm current requirements with the regulator and school',
        eligibility: 'Confirm local rules, school terms and visa requirements',
        fee: 'Request a current written quote from the selected flying school',
        authority: 'SACAA',
        highlights: [
            'Check current school approval directly with the regulator',
            'Confirm local weather and operating conditions with the school',
            'Compare current itemized quotes directly with providers',
            'Check applicable DGCA conversion requirements',
        ],
        href: '/flying-school/south-africa',
        ctaLabel: 'Explore South Africa Guide →',
        bg: 'from-yellow-700 to-yellow-900',
    },
    {
        id: 'offers',
        tag: 'Current offer terms',
        tagColor: 'bg-purple-600',
        icon: '📌',
        title: 'Written Offer Terms',
        subtitle: 'Ask for any current written terms before enrolling',
        duration: 'Varies',
        hours: 'Not applicable',
        eligibility: 'Current provider terms apply',
        fee: 'Confirm current written pricing and conditions',
        authority: 'Provider-specific',
        highlights: [
            'Current offers must be confirmed in writing',
            'Ask for the latest terms before deciding',
            'No scholarship offer is confirmed on this page; verify any current written offer and conditions with its provider',
            'Contact the academy for current information',
        ],
        href: '/contact',
        ctaLabel: 'Ask about current options →',
        bg: 'from-purple-700 to-purple-950',
    },
];

const syllabus = [
    {
        phase: 'Phase 1: Ground School',
        duration: 'Varies by batch schedule',
        topics: ['Air Navigation', 'Meteorology', 'Air Regulations', 'Technical General', 'RTR (Radio Telephony)', 'Aviation Medicine'],
    },
    {
        phase: 'Phase 2: PPL Training',
        duration: 'Varies by flying-school schedule',
        topics: ['Solo flights', 'Cross-country flying', 'Night flying', 'Basic instrument flying', 'Emergency procedures', 'PPL skill test'],
    },
    {
        phase: 'Phase 3: CPL Flying',
        duration: 'Varies by flying-school schedule',
        topics: ['Instrument Rating (IR)', 'Multi-engine rating', 'Advanced navigation', 'CPL skill test', 'Type rating prep', 'Airline interview prep'],
    },
];

const eligibilityList = [
    { label: 'Age', desc: 'Confirm the current minimum age for the licence you plan to pursue.' },
    { label: 'Education', desc: 'Check accepted subjects, documents and any applicable alternate routes in current DGCA guidance.' },
    { label: 'Medical', desc: 'Review the medical category and assessment process for the intended licence.' },
    { label: 'Written examinations', desc: 'Verify the applicable papers and current examination rules before booking.' },
    { label: 'Flying experience', desc: 'Confirm required experience and its component breakdown against current DGCA rules.' },
    { label: 'Language proficiency', desc: 'Review current language requirements and the applicable assessment process.' },
    { label: 'Personal eligibility', desc: 'Confirm applicable personal eligibility and supporting records with DGCA.' },
    { label: 'Academy admission', desc: 'Confirm course-specific entry terms, schedule and provider responsibilities directly.' },
];

const salaryData = [
    { level: 'First Officer (Beginner)', range: 'Not published', annual: 'Varies by employer and contract' },
    { level: 'Senior First Officer', range: 'Not published', annual: 'Varies by employer and contract' },
    { level: 'Captain (Senior Pilot)', range: 'Not published', annual: 'Varies by employer and contract' },
];

const whyWeOne = [
    { icon: '🏛️', title: 'DGCA Ground Preparation', desc: 'The academy teaches DGCA ground subjects; the regulator sets licensing requirements and issues licences.' },
    { icon: '🌍', title: 'Partner Flying Schools', desc: 'Flight training is arranged through partner flying schools. Confirm each school’s current status, location, availability, and terms.' },
    { icon: '👨‍✈️', title: 'Course Guidance', desc: 'Contact the academy to confirm current course details and teaching arrangements.' },
    { icon: '📈', title: 'Career Guidance', desc: 'Interview preparation and career guidance, including airline interview practice and counselling.' },
    { icon: '💸', title: 'Fees & Terms', desc: 'Contact the academy and selected flying school for current written fees and terms; no unverified price or discount is stated here.' },
    { icon: '🏥', title: 'Medical Information', desc: 'DGCA medical requirements and examination locations are set or listed by the relevant authorities.' },
];

/*
 * REWRITTEN 2026-09-15 during the site-wide pay sweep. Each of these six roles
 * carried a monthly rupee band. None traced to a primary source — Indian
 * airlines and operators do not publish pay scales — and the site was stating
 * eleven different unsourced ranges across as many pages. The `salary` key now
 * describes what the role IS, which is true and which is what a reader choosing
 * a course actually needs. /commercial-pilot-license-salary carries the honest
 * treatment of pay. Do not put a band back without a source and a date.
 */
const careerOptions = [
    { icon: '✈️', title: 'Airline Pilot', salary: 'Scheduled airline operations; the seat most CPL holders are aiming for' },
    { icon: '📦', title: 'Cargo Pilot', salary: 'Freight operations, often on night schedules' },
    { icon: '🛩️', title: 'Charter Pilot', salary: 'Non-scheduled flights, varied routes and aircraft' },
    { icon: '🎓', title: 'Flight Instructor', salary: 'Teaching at an FTO; the route that keeps you flying in India' },
    { icon: '💼', title: 'Corporate Pilot', salary: 'Business aviation for a single operator or owner' },
    { icon: '🚑', title: 'Air Ambulance', salary: 'Medical evacuation and patient transfer flights' },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function CoursesPage() {
    return (
        <Layout
            title="Pilot Training Courses: CPL, PPL & DGCA | We One Aviation"
            description="Explore We One Aviation's DGCA ground classes, CPL and PPL pathways, and flying-school guides. Confirm each provider's scope and current fees directly."
        >
            <HeroSlider customSlides={heroSlides} asH1={false} />

            <section className="bg-white py-4 px-4">
                <div className="max-w-7xl mx-auto text-sm text-gray-600">
                    For a national pathway overview, read our{' '}
                    <Link href="/pilot-training-in-india" className="text-av-blue hover:text-av-orange underline">pilot training in India guide</Link>;
                    for Delhi-area guidance, see{' '}
                    <Link href="/pilot-training-in-delhi" className="text-av-blue hover:text-av-orange underline">pilot training in Delhi</Link>.
                    For sourced cost components and questions to ask providers, visit our{' '}
                    <Link href="/cost-transparency" className="text-av-blue hover:text-av-orange underline">cost transparency guide</Link>.
                </div>
            </section>

            {/* ── H1 with Primary Keywords ── */}
            <div className="bg-av-orange py-4 text-center">
                <h1 className="text-white font-bold text-xl px-4">
                    Pilot Training Courses in India – CPL, PPL, DGCA Ground Classes
                </h1>
                <p className="text-white font-medium text-sm px-4 mt-1">
                    Explore DGCA ground-subject preparation, licence pathways, and partner-school flying training. Confirm current fees and provider availability directly.
                </p>
            </div>

            {/* ── Stats Bar ── */}
            <div className="bg-av-blue py-6">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 gap-6">
                    {stats.map((s, i) => (
                        <ScrollReveal key={s.label} delay={i * 80} className="text-center">
                            <div className="text-2xl mb-1">{s.icon}</div>
                            <div className="font-montserrat text-xl font-black text-av-orange">{s.num}</div>
                            <div className="text-white/60 text-xs mt-0.5">{s.label}</div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>

            {/* ── All Courses ── */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-12">
                        <div className="section-tag">Our Programs</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            All Pilot Training <span className="text-av-orange">Courses</span>
                        </h2>
                        <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm leading-relaxed">
                            The cards distinguish ground preparation, licence pathways and flying-school options. Confirm each provider's current approval, course scope, schedule and written quote.
                        </p>
                    </ScrollReveal>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course, i) => (
                            <ScrollReveal key={course.id} delay={i * 80}>
                                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden card-hover hover:border-av-orange/30 transition-all h-full flex flex-col">
                                    {/* Card Header */}
                                    <div className={`bg-gradient-to-br ${course.bg} p-6 relative`}>
                                        <span className={`inline-block ${course.tagColor} text-white text-xs font-bold px-3 py-1 rounded-full mb-3`}>
                                            {course.tag}
                                        </span>
                                        <div className="text-4xl mb-2">{course.icon}</div>
                                        <h3 className="font-montserrat font-black text-white text-lg leading-snug">{course.title}</h3>
                                        <p className="text-white/60 text-xs mt-1">{course.subtitle}</p>
                                    </div>

                                    {/* Quick Facts */}
                                    <div className="grid grid-cols-2 border-b border-gray-100">
                                        {[
                                            { label: 'Duration', val: course.duration },
                                            { label: 'Flight Hours', val: course.hours },
                                            { label: 'Eligibility', val: course.eligibility },
                                            { label: 'Fee guidance', val: course.fee },
                                        ].map((fact) => (
                                            <div key={fact.label} className="px-4 py-3 border-r border-b border-gray-100 last:border-r-0">
                                                <div className="text-xs text-gray-400 uppercase tracking-wider">{fact.label}</div>
                                                <div className="font-montserrat font-bold text-av-blue text-xs mt-0.5">{fact.val}</div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Highlights */}
                                    <div className="px-5 py-4 flex-grow">
                                        <p className="text-xs font-semibold text-av-blue mb-2">Key details:</p>
                                        <ul className="space-y-1.5">
                                            {course.highlights.map((h, j) => (
                                                <li key={j} className="flex items-start gap-2 text-xs text-gray-500">
                                                    <span className="text-av-orange mt-0.5 flex-shrink-0">▸</span> {h}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Authority + CTA */}
                                    <div className="px-5 pb-5">
                                        <div className="text-xs text-gray-400 mb-3">
                                            Authority: <span className="font-semibold text-av-blue">{course.authority}</span>
                                        </div>
                                        <Link
                                            href={course.href}
                                            className="block w-full bg-av-blue text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-av-orange transition-all"
                                        >
                                            {course.ctaLabel}
                                        </Link>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CPL Syllabus ── */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-10">
                        <div className="section-tag">CPL Training Path</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            Commercial Pilot <span className="text-av-orange">Training Phases</span>
                        </h2>
                        <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm">
                            A CPL pathway combines ground-subject preparation, flight training and licence checks. We One teaches ground subjects; partner flying schools deliver flight training under their own current terms.
                        </p>
                    </ScrollReveal>

                    <div className="space-y-4 max-w-4xl mx-auto">
                        {syllabus.map((phase, i) => (
                            <ScrollReveal key={phase.phase} delay={i * 100}>
                                <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                                    <div className="flex items-center justify-between bg-av-blue px-6 py-4">
                                        <h3 className="font-montserrat font-bold text-white text-sm">{phase.phase}</h3>
                                        <span className="text-av-orange text-xs font-semibold bg-white/10 px-3 py-1 rounded-full">{phase.duration}</span>
                                    </div>
                                    <div className="px-6 py-4 bg-white grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                        {phase.topics.map((t, j) => (
                                            <div key={j} className="flex items-start gap-2 text-sm text-gray-600">
                                                <span className="text-av-orange mt-0.5 flex-shrink-0">▸</span> {t}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Eligibility ── */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-10">
                        <div className="section-tag">Requirements</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            Eligibility <span className="text-av-orange">Criteria</span>
                        </h2>
                        <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
                            Licensing eligibility and academy course-entry terms are separate. Read our{' '}
                            <Link href="/commercial-pilot-license-eligibility" className="text-av-blue underline hover:text-av-orange">CPL eligibility guide</Link>{' '}
                            for the licensing sequence; confirm program-specific prerequisites directly with the academy and selected flying school.
                        </p>
                    </ScrollReveal>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                        {eligibilityList.map((item, i) => (
                            <ScrollReveal key={item.label} delay={i * 60}>
                                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-3 card-hover hover:border-av-orange/30 transition-all h-full">
                                    <span className="text-av-orange font-black text-lg flex-shrink-0 mt-0.5">✓</span>
                                    <div>
                                        <div className="font-montserrat font-bold text-av-blue text-sm mb-1">{item.label}</div>
                                        <div className="text-gray-500 text-xs leading-relaxed">{item.desc}</div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Salary Section ── */}
            <section className="py-20 px-4 bg-gradient-to-br from-av-blue via-av-navy to-av-blue">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-10">
                        <div className="section-tag">Earning Potential</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-white">
                            Commercial Pilot <span className="text-av-orange">Salary in India</span>
                        </h2>
                        <p className="text-white/60 mt-3 max-w-xl mx-auto text-sm">
                            Pilot pay depends on the employer, role, roster and contract. Compare current written offer terms directly; this page does not publish a verified national salary range.
                        </p>
                    </ScrollReveal>

                    <div className="grid sm:grid-cols-3 gap-6 mb-10">
                        {salaryData.map((s, i) => (
                            <ScrollReveal key={s.level} delay={i * 100}>
                                <div className="glass rounded-2xl overflow-hidden">
                                    <div className="bg-av-orange/20 border-b border-white/10 px-5 py-4">
                                        <div className="font-montserrat font-bold text-white text-sm">{s.level}</div>
                                        <div className="text-av-orange font-black text-xl mt-1">{s.range}</div>
                                    </div>
                                    <div className="px-5 py-4">
                                        <div className="text-white/60 text-xs">{s.annual}</div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    {/* Career Options */}
                    <ScrollReveal>
                        <h3 className="font-montserrat font-bold text-white text-center mb-6 text-xl">Career Paths After CPL</h3>
                    </ScrollReveal>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {careerOptions.map((c, i) => (
                            <ScrollReveal key={c.title} delay={i * 60}>
                                <div className="glass rounded-2xl p-4 text-center card-hover">
                                    <div className="text-3xl mb-2">{c.icon}</div>
                                    <div className="font-montserrat font-bold text-white text-xs mb-1">{c.title}</div>
                                    <div className="text-av-orange font-semibold text-xs">{c.salary}</div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Why We One ── */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-12">
                        <div className="section-tag">Why Choose Us</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            Why We One <span className="text-av-orange">Aviation Academy?</span>
                        </h2>
                        <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm">
                            DGCA ground classes and flight-training placement for students working toward a commercial licence.
                        </p>
                    </ScrollReveal>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whyWeOne.map((item, i) => (
                            <ScrollReveal key={item.title} delay={i * 80}>
                                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 card-hover hover:border-av-orange/30 transition-all h-full flex gap-4">
                                    <div className="text-3xl flex-shrink-0">{item.icon}</div>
                                    <section>
                                        <h3 className="font-montserrat font-bold text-av-blue mb-2">{item.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                                    </section>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── How to Start ── */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-12">
                        <div className="section-tag">Process</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-av-blue">
                            How to <span className="text-av-orange">Get Started</span>
                        </h2>
                    </ScrollReveal>


                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-20 px-4 bg-gradient-to-br from-av-blue to-av-navy">
                <div className="max-w-3xl mx-auto text-center">
                    <ScrollReveal>
                        <div className="section-tag">Take Off Your Career</div>
                        <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-white mb-4">
                            Ready to Become a <span className="text-av-orange">Commercial Pilot?</span>
                        </h2>
                        <p className="text-white/70 text-sm leading-relaxed mb-8 max-w-xl mx-auto">
                            Get free career counselling today and take the first step toward the skies. ✈️
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="inline-block bg-av-orange text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-av-blue transition-all text-sm shadow-lg"
                            >
                                Get Free Counselling →
                            </Link>
                            <a
                                href="https://wa.me/919355611996"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-white/10 border border-white/30 text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-av-blue transition-all text-sm"
                            >
                                WhatsApp Now
                            </a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </Layout>
    );
}