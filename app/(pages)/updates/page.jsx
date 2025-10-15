import { ArrowLeft, Zap, BookOpen, Plus, Sparkles } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Updates & Roadmap | CLATPrep',
  description:
    'See what we are building next: performance improvements, sectional tests, more exams, and UX enhancements.',
}

const roadmap = [
  {
    title: 'Faster App Performance',
    detail:
      'Optimizing load times, caching frequently used data, and tuning database queries for snappier navigation.',
    status: 'In Progress',
    icon: Zap,
    color: 'blue',
  },
  {
    title: 'More Sectional Tests',
    detail:
      'Expanding focused practice sets with varying difficulty and curated explanations for each topic.',
    status: 'Planned',
    icon: BookOpen,
    color: 'purple',
  },
  {
    title: 'Additional Exams',
    detail:
      'Bringing more law entrance and related exams to broaden coverage and practice material.',
    status: 'Planned',
    icon: Plus,
    color: 'green',
  },
  {
    title: 'Improved User Experience',
    detail:
      'Refining UI flows, enhancing accessibility, and simplifying key actions like resume, review, and reattempt.',
    status: 'Ongoing',
    icon: Sparkles,
    color: 'amber',
  },
]

const statusColors = {
  'In Progress': 'bg-blue-100 text-blue-700 border-blue-200',
  Planned: 'bg-purple-100 text-purple-700 border-purple-200',
  Ongoing: 'bg-amber-100 text-amber-700 border-amber-200',
}

const iconColors = {
  blue: 'bg-blue-50 text-blue-600',
  purple: 'bg-purple-50 text-purple-600',
  green: 'bg-green-50 text-green-600',
  amber: 'bg-amber-50 text-amber-600',
}

export default function Updates() {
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
        <header className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-1.5 text-xs font-medium text-white">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-400"></div>
            Building the Future
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Updates & Roadmap
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
            Our team is continuously improving CLATPrep — faster performance,
            more content, and better experience.
          </p>
        </header>

        {/* Roadmap Cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {roadmap.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-gray-300"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Icon */}
                <div
                  className={`mb-4 inline-flex rounded-xl p-3 ${
                    iconColors[item.color]
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                {/* Status Badge */}
                <span
                  className={`absolute right-6 top-6 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
                    statusColors[item.status]
                  }`}
                >
                  {item.status}
                </span>

                {/* Content */}
                <h3 className="mb-2 text-xl font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {item.detail}
                </p>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full"></div>
              </div>
            )
          })}
        </div>

        {/* Feedback Section */}
        <section className="mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 sm:p-10 lg:p-12 shadow-xl">
          <div className="relative">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/5 blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5 blur-3xl"></div>

            <div className="relative">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Have a suggestion?
              </h2>
              <p className="mt-3 max-w-xl text-sm text-gray-300 sm:text-base">
                We love feedback. Share what you want to see next on our contact
                page, or let us know how we can make CLATPrep even better.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-transform hover:scale-105 hover:shadow-lg"
              >
                Send feedback
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer Note */}
        <p className="mt-8 text-center text-xs text-gray-500">
          Last updated: October 2025 • Check back regularly for new updates
        </p>
      </section>
    </main>
  )
}
