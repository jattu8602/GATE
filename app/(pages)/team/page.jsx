import Link from 'next/link'
import {
  ArrowLeft,
  Linkedin,
  Instagram,
  Twitter,
  Youtube,
  Users,
} from 'lucide-react'

export const metadata = {
  title: 'Our Team | CLATPrep',
  description:
    'Meet the people building CLATPrep. Connect with us on social platforms.',
}

const members = [
  {
    id: '1',
    name: 'Kabir Jaiswal',
    role: 'Founder',
    image: '/icons/icon_1.png',
    linkedin: '#',
    insta: '#',
    twitter: '#',
    youtube: '',
    bio: "Visionary leader driving CLATPrep's mission to democratize CLAT preparation.",
  },
  {
    id: '2',
    name: 'Nitesh Chourasiya',
    role: 'Full Stack Developer',
    image: '/icons/icon_2.png',
    linkedin: '#',
    insta: '',
    twitter: '#',
    youtube: '#',
    bio: 'Building scalable solutions and crafting seamless user experiences.',
  },
  {
    id: '3',
    name: 'Anshul Rathore',
    role: 'Content & Marketing',
    image: '/icons/icon_3.png',
    linkedin: '',
    insta: '#',
    twitter: '',
    youtube: '',
    bio: 'Creating engaging content and connecting with students across India.',
  },
]

const socialIcons = {
  linkedin: { icon: Linkedin, color: 'hover:text-blue-600' },
  insta: { icon: Instagram, color: 'hover:text-pink-500' },
  twitter: { icon: Twitter, color: 'hover:text-sky-500' },
  youtube: { icon: Youtube, color: 'hover:text-red-600' },
}

export default function Team() {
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
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-1.5 text-xs font-medium text-white">
            <Users className="h-3 w-3" />
            Meet the Team
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Our Team
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
            Passionate builders and mentors dedicated to making CLAT preparation
            accessible and effective for everyone.
          </p>
        </header>

        {/* Team Cards */}
        <div className="mb-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, index) => (
            <article
              key={member.id}
              className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all hover:shadow-xl hover:border-gray-300"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Profile Image */}
              <div className="relative mx-auto mb-5 h-32 w-32">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 opacity-0 blur-xl transition-opacity group-hover:opacity-50"></div>
                <img
                  src={member.image}
                  alt={member.name}
                  className="relative h-full w-full rounded-full border-4 border-white object-cover shadow-lg ring-2 ring-gray-100 transition-transform group-hover:scale-105"
                />
              </div>

              {/* Member Info */}
              <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
              <p className="mt-1 text-sm font-medium text-purple-600">
                {member.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {member.bio}
              </p>

              {/* Social Links */}
              <div className="mt-5 flex items-center justify-center gap-3 border-t border-gray-100 pt-5">
                {Object.entries(socialIcons).map(
                  ([key, { icon: Icon, color }]) => {
                    if (!member[key]) return null
                    return (
                      <Link
                        key={key}
                        href={member[key]}
                        aria-label={key}
                        className={`rounded-lg bg-gray-50 p-2.5 text-gray-600 transition-all hover:bg-gray-100 ${color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </Link>
                    )
                  }
                )}
              </div>

              {/* Hover Effect */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></div>
            </article>
          ))}
        </div>

        {/* Join Team CTA */}
        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 shadow-xl sm:p-10 lg:p-12">
          <div className="relative">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/5 blur-2xl"></div>
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5 blur-3xl"></div>

            <div className="relative text-center">
              <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white">
                <Users className="h-3 w-3" />
                We're Growing
              </div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Want to Join Our Team?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-gray-300 sm:text-base">
                We're always looking for talented individuals who share our
                passion for education and technology. Reach out to explore
                opportunities!
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-transform hover:scale-105 hover:shadow-lg"
              >
                Get in Touch
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer Note */}
        <p className="mt-8 text-center text-xs text-gray-500">
          Building the future of CLAT preparation together
        </p>
      </section>
    </main>
  )
}
