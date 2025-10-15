import Link from 'next/link'
import {
  ArrowLeft,
  FileText,
  Target,
  BarChart3,
  Trophy,
  RotateCcw,
  CreditCard,
  Zap,
  Shield,
  Save,
  Database,
  ArrowRight,
} from 'lucide-react'

export const metadata = {
  title: 'Services | CLATPrep',
  description:
    'Explore CLATPrep services: full-length tests, sectional practice, analytics, leaderboard, reattempts, subscriptions, and more.',
}

const features = [
  {
    title: 'Full-Length Mock Tests',
    description:
      'Exam-accurate CLAT mock tests with timing, negative marking, and realistic sections to build stamina and strategy.',
    highlight: 'Timed, realistic, comprehensive',
    icon: FileText,
    color: 'blue',
  },
  {
    title: 'Sectional Practice',
    description:
      'Focused practice by section (English, Legal Reasoning, Logical Reasoning, GK, Quant), with fine-grained control.',
    highlight: 'Target weaknesses precisely',
    icon: Target,
    color: 'purple',
  },
  {
    title: 'Smart Analytics',
    description:
      'Deep insights into accuracy, speed, topic-wise performance, and improvement suggestions based on attempts.',
    highlight: 'Improve with data',
    icon: BarChart3,
    color: 'green',
  },
  {
    title: 'Leaderboard & Competition',
    description:
      'Compete with peers on national leaderboards to benchmark performance and track progress.',
    highlight: 'Stay motivated',
    icon: Trophy,
    color: 'amber',
  },
  {
    title: 'Reattempts & Review',
    description:
      'Reattempt previous tests, review detailed solutions, and learn from explanations to close knowledge gaps.',
    highlight: 'Master concepts',
    icon: RotateCcw,
    color: 'red',
  },
  {
    title: 'Flexible Plans',
    description:
      'Choose free or premium access. Premium unlocks all tests, advanced analytics, and priority updates.',
    highlight: 'Affordable & flexible',
    icon: CreditCard,
    color: 'indigo',
  },
]

const performanceFeatures = [
  {
    text: 'Fast, responsive UI with mobile-first design',
    icon: Zap,
  },
  {
    text: 'Reliable test-taking flow with autosave and resume',
    icon: Save,
  },
  {
    text: 'Secure authentication and role-based access',
    icon: Shield,
  },
  {
    text: 'Scalable backend with Prisma and optimized queries',
    icon: Database,
  },
]

const iconColors = {
  blue: 'bg-blue-50 text-blue-600',
  purple: 'bg-purple-50 text-purple-600',
  green: 'bg-green-50 text-green-600',
  amber: 'bg-amber-50 text-amber-600',
  red: 'bg-red-50 text-red-600',
  indigo: 'bg-indigo-50 text-indigo-600',
}

export default function Services() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12 lg:py-16">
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
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-1.5 text-xs font-medium text-white">
            <Zap className="h-3 w-3" />
            Comprehensive Preparation Platform
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Our Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
            Everything you need to prepare smarter for CLAT — practice, analyze,
            and improve continuously.
          </p>
        </header>

        {/* Feature Cards */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <article
                key={feature.title}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-gray-300"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Icon */}
                <div
                  className={`mb-4 inline-flex rounded-xl p-3 ${
                    iconColors[feature.color]
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-600">
                  {feature.description}
                </p>

                {/* Highlight Badge */}
                <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                  {feature.highlight}
                </span>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full"></div>
              </article>
            )
          })}
        </div>

        {/* Performance Section */}
        <section className="mb-12 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Built for Performance
            </h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Engineered with cutting-edge technology for a seamless experience
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {performanceFeatures.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-5 transition-all hover:shadow-md"
                >
                  <div className="inline-flex rounded-lg bg-gray-100 p-2.5">
                    <Icon className="h-5 w-5 text-gray-700" />
                  </div>
                  <p className="flex-1 pt-1 text-sm leading-relaxed text-gray-700">
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Call to Action */}
        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 shadow-xl sm:p-10 lg:p-12">
          <div className="relative">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/5 blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5 blur-3xl"></div>

            <div className="relative">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Ready to Get Started?
              </h2>
              <p className="mt-3 max-w-xl text-sm text-gray-300 sm:text-base">
                Take a free test, explore analytics, and upgrade anytime for
                full access to all premium features.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/dashboard/free-test"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-transform hover:scale-105 hover:shadow-lg"
                >
                  Try a free test
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/dashboard/payments"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  View plans
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Note */}
        <p className="mt-8 text-center text-xs text-gray-500">
          All features designed to help you achieve your CLAT goals
        </p>
      </section>
    </main>
  )
}
