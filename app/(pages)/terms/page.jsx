import Link from 'next/link'
import {
  ArrowLeft,
  FileText,
  User,
  ShieldCheck,
  Copyright,
  CreditCard,
  AlertTriangle,
  Mail,
  Scale,
} from 'lucide-react'

export const metadata = {
  title: 'Terms & Conditions | CLATPrep',
  description:
    'Read the terms and conditions for using CLATPrep. Understand your rights, responsibilities, and our acceptable use policy.',
}

const sections = [
  {
    title: 'Accounts',
    icon: User,
    color: 'blue',
    body: 'You are responsible for safeguarding your account credentials and for any activity under your account. Notify us immediately of any unauthorized use.',
  },
  {
    title: 'Acceptable Use',
    icon: ShieldCheck,
    color: 'green',
    body: [
      'Do not attempt to disrupt or compromise the platform or other users.',
      'Do not copy, redistribute, or resell content without permission.',
      'Use your subscription and access only as permitted by your plan.',
    ],
    isList: true,
  },
  {
    title: 'Intellectual Property',
    icon: Copyright,
    color: 'purple',
    body: 'All content, trademarks, and logos on CLATPrep are the property of their respective owners. You may use the platform for personal, non-commercial purposes.',
  },
  {
    title: 'Subscriptions & Payments',
    icon: CreditCard,
    color: 'amber',
    body: 'Paid plans and renewals are handled by our payment provider. Refunds, where applicable, follow our plan-specific policies and local laws.',
  },
  {
    title: 'Limitation of Liability',
    icon: AlertTriangle,
    color: 'red',
    body: 'CLATPrep is provided "as is". To the fullest extent permitted by law, we are not liable for indirect or consequential damages arising from use of the platform.',
  },
  {
    title: 'Termination',
    icon: AlertTriangle,
    color: 'orange',
    body: 'We may suspend or terminate accounts that violate these terms. You may stop using the service at any time.',
  },
  {
    title: 'Contact',
    icon: Mail,
    color: 'indigo',
    body: 'For questions about these terms, please reach out via the contact page.',
  },
]

const iconColors = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-green-50 text-green-600',
  purple: 'bg-purple-50 text-purple-600',
  amber: 'bg-amber-50 text-amber-600',
  red: 'bg-red-50 text-red-600',
  orange: 'bg-orange-50 text-orange-600',
  indigo: 'bg-indigo-50 text-indigo-600',
}

export default function Terms() {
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
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1.5 text-xs font-medium text-white">
            <Scale className="h-3 w-3" />
            Legal Terms
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Terms & Conditions
          </h1>
          <p className="mt-4 max-w-3xl text-base text-gray-600 sm:text-lg">
            Please read these terms carefully before using CLATPrep. By
            accessing or using the platform, you agree to be bound by these
            terms.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Effective: {new Date().getFullYear()}
          </p>
        </header>

        {/* Table of Contents */}
        <div className="mb-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            Quick Navigation
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section, index) => (
              <a
                key={index}
                href={`#section-${index}`}
                className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-gray-400 transition-colors group-hover:bg-gray-900"></div>
                <span>{section.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Terms Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <section
                key={index}
                id={`section-${index}`}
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

                {section.isList ? (
                  <ul className="space-y-3">
                    {section.body.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400"></div>
                        <span className="text-sm leading-relaxed text-gray-700 sm:text-base">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
                    {section.body}
                  </p>
                )}
              </section>
            )
          })}
        </div>

        {/* Important Notice */}
        <div className="mt-12 rounded-2xl border-2 border-amber-200 bg-amber-50 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="inline-flex rounded-xl bg-amber-100 p-3">
              <AlertTriangle className="h-6 w-6 text-amber-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-amber-900">
                Important Notice
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-amber-800">
                These terms may be updated from time to time. We will notify you
                of material changes through the platform or via email. Continued
                use of CLATPrep after changes constitutes acceptance of the
                updated terms.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <section className="mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 shadow-xl sm:p-10 lg:p-12">
          <div className="relative">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/5 blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5 blur-3xl"></div>

            <div className="relative text-center">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Questions about our terms?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-gray-300 sm:text-base">
                If you have any questions or concerns about these terms and
                conditions, our team is here to help clarify.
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
          By using CLATPrep, you acknowledge that you have read and agree to
          these terms
        </p>
      </section>
    </main>
  )
}
