import {
  ArrowLeft,
  Shield,
  Database,
  Lock,
  Users,
  Cookie,
  FileText,
  Mail,
  RefreshCw,
  UserCheck,
} from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy | CLATPrep',
  description:
    'Learn how CLATPrep collects, uses, and protects your data. We prioritize user privacy, security, and transparency across our platform.',
}

const sections = [
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    icon: Database,
    color: 'blue',
    content: [
      'Account data: name, email, profile details you provide during signup or later in your profile.',
      'Usage data: pages visited, tests taken, scores, device info, and approximate location (derived from IP) to improve your experience.',
      'Payment data: if you purchase a plan, payment identifiers are processed by our payment provider; we do not store full card details.',
      'Communications: messages you send via contact forms, feedback, or support.',
    ],
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Information',
    icon: FileText,
    color: 'purple',
    content: [
      'Provide core features like test-taking, scoring, and progress tracking.',
      'Personalize content, recommendations, and analytics in your dashboard.',
      'Process payments and manage subscriptions securely.',
      'Communicate updates, service changes, and important account notices.',
      'Detect fraud, prevent abuse, and ensure platform integrity.',
    ],
  },
  {
    id: 'data-sharing',
    title: 'Data Sharing',
    icon: Users,
    color: 'green',
    content: [
      'We do not sell your personal information. We may share limited data with trusted service providers (e.g., authentication, analytics, and payments) strictly to operate the service. These providers are bound by confidentiality and security obligations.',
    ],
    isParagraph: true,
  },
  {
    id: 'security',
    title: 'Security',
    icon: Lock,
    color: 'red',
    content: [
      'We implement administrative, technical, and physical safeguards to protect your data. While no system is completely secure, we continuously improve our defenses and follow best practices.',
    ],
    isParagraph: true,
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    icon: RefreshCw,
    color: 'amber',
    content: [
      'We retain your information for as long as your account is active or as needed to provide services, comply with legal obligations, resolve disputes, and enforce agreements. You can request deletion as described below.',
    ],
    isParagraph: true,
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    icon: UserCheck,
    color: 'indigo',
    content: [
      'Access, update, or correct your account information.',
      'Request export or deletion of your data (subject to legal requirements).',
      'Control communication preferences and marketing emails.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies & Tracking',
    icon: Cookie,
    color: 'orange',
    content: [
      'We use cookies and similar technologies to maintain sessions, remember preferences, and analyze usage. You may control cookies in your browser settings, but some features may not function properly if disabled.',
    ],
    isParagraph: true,
  },
  {
    id: 'children',
    title: "Children's Privacy",
    icon: Shield,
    color: 'pink',
    content: [
      'Our services are intended for users in accordance with applicable laws and exam eligibility. If you believe a child has provided personal data without consent, please contact us so we can take appropriate action.',
    ],
    isParagraph: true,
  },
  {
    id: 'changes',
    title: 'Changes to This Policy',
    icon: RefreshCw,
    color: 'cyan',
    content: [
      'We may update this Privacy Policy to reflect changes in our practices or for legal reasons. Material changes will be communicated through the app or by email.',
    ],
    isParagraph: true,
  },
  {
    id: 'contact',
    title: 'Contact Us',
    icon: Mail,
    color: 'gray',
    content: [
      'Have questions about privacy? Reach out via our contact page or email us. We aim to respond promptly.',
    ],
    isParagraph: true,
  },
]

const iconColors = {
  blue: 'bg-blue-50 text-blue-600',
  purple: 'bg-purple-50 text-purple-600',
  green: 'bg-green-50 text-green-600',
  red: 'bg-red-50 text-red-600',
  amber: 'bg-amber-50 text-amber-600',
  indigo: 'bg-indigo-50 text-indigo-600',
  orange: 'bg-orange-50 text-orange-600',
  pink: 'bg-pink-50 text-pink-600',
  cyan: 'bg-cyan-50 text-cyan-600',
  gray: 'bg-gray-50 text-gray-600',
}

export default function Privacy() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-12 lg:py-16">
        {/* Back Button */}
        <Link
          href="/"
          className="group mb-8 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span className="text-sm font-medium">Back</span>
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-1.5 text-xs font-medium text-white">
            <Shield className="h-3 w-3" />
            Your Privacy, Protected
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-3xl text-base text-gray-600 sm:text-lg">
            Your privacy matters. This policy explains what we collect, why we
            collect it, and how we keep it safe.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Last updated: {new Date().getFullYear()}
          </p>
        </header>

        {/* Table of Contents */}
        <div className="mb-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            Quick Navigation
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-gray-400 transition-colors group-hover:bg-gray-900"></div>
                <span>{section.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Privacy Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-20 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md sm:p-8"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="mb-4 flex items-start gap-4">
                  <div
                    className={`inline-flex rounded-xl p-3 ${
                      iconColors[section.color]
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>
                </div>

                {section.isParagraph ? (
                  <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                    {section.content[0]}
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {section.content.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400"></div>
                        <span className="text-sm leading-relaxed text-gray-700 sm:text-base">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )
          })}
        </div>

        {/* CTA Section */}
        <section className="mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 shadow-xl sm:p-10 lg:p-12">
          <div className="relative">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/5 blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5 blur-3xl"></div>

            <div className="relative">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Questions about your privacy?
              </h2>
              <p className="mt-3 max-w-xl text-sm text-gray-300 sm:text-base">
                We're committed to transparency and protecting your data. If you
                have any concerns or questions, don't hesitate to reach out.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-transform hover:scale-105 hover:shadow-lg"
              >
                Contact Us
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer Note */}
        <p className="mt-8 text-center text-xs text-gray-500">
          We review and update this policy regularly to ensure it reflects our
          practices and legal requirements
        </p>
      </section>
    </main>
  )
}
