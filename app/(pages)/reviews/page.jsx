import { ArrowLeft, Star, Quote, TrendingUp, Users } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Student Reviews | CLATPrep',
  description:
    'Real feedback from learners. Snapshot of reviews to showcase outcomes and experience.',
}

// Static snapshot only (no backend fetch here)
const reviews = [
  {
    id: 'r1',
    name: 'Ananya Gupta',
    rating: 5,
    title: 'Boosted my accuracy!',
    body: 'The analytics helped me focus on weak areas. My accuracy improved a lot in Legal Reasoning.',
    avatar: 'AG',
    color: 'blue',
  },
  {
    id: 'r2',
    name: 'Kabir Sharma',
    rating: 4,
    title: 'Realistic mocks',
    body: 'Mocks feel like the real exam. Time pressure practice really helped me manage sections better.',
    avatar: 'KS',
    color: 'purple',
  },
  {
    id: 'r3',
    name: 'Sara Khan',
    rating: 5,
    title: 'Loved the leaderboard',
    body: 'Competing with friends kept me consistent. Also liked the reattempt feature for tough tests.',
    avatar: 'SK',
    color: 'green',
  },
]

const stats = [
  {
    label: 'Average Rating',
    value: '4.8',
    icon: Star,
    color: 'amber',
  },
  {
    label: 'Success Rate',
    value: '92%',
    icon: TrendingUp,
    color: 'green',
  },
  {
    label: 'Active Students',
    value: '5K+',
    icon: Users,
    color: 'blue',
  },
]

const avatarColors = {
  blue: 'bg-blue-100 text-blue-700',
  purple: 'bg-purple-100 text-purple-700',
  green: 'bg-green-100 text-green-700',
}

const statColors = {
  amber: 'bg-amber-50 text-amber-600',
  green: 'bg-green-50 text-green-600',
  blue: 'bg-blue-50 text-blue-600',
}

function Stars({ n = 5 }) {
  return (
    <div className="flex gap-0.5 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4"
          fill={i < n ? 'currentColor' : 'none'}
          strokeWidth={i < n ? 0 : 2}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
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
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-1.5 text-xs font-medium text-white">
            <Star className="h-3 w-3 fill-current" />
            Trusted by Students
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Student Reviews
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
            Real experiences from learners who prepared with CLATPrep and
            achieved their goals.
          </p>
        </header>

        {/* Stats Section */}
        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all hover:shadow-md"
              >
                <div
                  className={`mx-auto mb-3 inline-flex rounded-xl p-3 ${
                    statColors[stat.color]
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-600">{stat.label}</p>
              </div>
            )
          })}
        </div>

        {/* Reviews Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <article
              key={review.id}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-gray-300"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Quote Icon */}
              <Quote className="absolute right-4 top-4 h-8 w-8 text-gray-100 transition-all group-hover:text-gray-200" />

              {/* Rating */}
              <div className="relative mb-4">
                <Stars n={review.rating} />
              </div>

              {/* Review Content */}
              <h3 className="mb-2 text-lg font-bold text-gray-900">
                {review.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                {review.body}
              </p>

              {/* Author */}
              <div className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                    avatarColors[review.color]
                  }`}
                >
                  {review.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {review.name}
                  </p>
                  <p className="text-xs text-gray-500">Verified Student</p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300 group-hover:w-full"></div>
            </article>
          ))}
        </div>

        {/* CTA Section */}
        <section className="mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 shadow-xl sm:p-10 lg:p-12">
          <div className="relative">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/5 blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5 blur-3xl"></div>

            <div className="relative text-center">
              <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white">
                <Star className="h-3 w-3 fill-current" />
                Join the Community
              </div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Ready to start your success story?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-gray-300 sm:text-base">
                Join thousands of students who have transformed their
                preparation with CLATPrep. Start practicing today!
              </p>
              <Link
                href="/signup"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-transform hover:scale-105 hover:shadow-lg"
              >
                Get Started Free
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer Note */}
        <p className="mt-8 text-center text-xs text-gray-500">
          Reviews are from verified students • More testimonials coming soon
        </p>
      </section>
    </main>
  )
}
