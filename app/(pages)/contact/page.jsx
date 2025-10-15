import {
  ArrowLeft,
  MessageCircle,
  Instagram,
  Mail,
  Send,
  Shield,
} from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Contact Us | CLATPrep',
  description:
    'Get in touch via WhatsApp, Instagram, or email. Send us a message through the form with human verification.',
}

const contactMethods = [
  {
    name: 'WhatsApp',
    description: 'Chat with us instantly',
    href: 'https://wa.me/',
    icon: MessageCircle,
    color: 'green',
  },
  {
    name: 'Instagram',
    description: 'Follow & DM us',
    href: 'https://instagram.com/',
    icon: Instagram,
    color: 'pink',
  },
  {
    name: 'Email',
    description: 'support@example.com',
    href: 'mailto:support@example.com',
    icon: Mail,
    color: 'blue',
  },
]

const iconColors = {
  green: 'bg-green-50 text-green-600 group-hover:bg-green-100',
  pink: 'bg-pink-50 text-pink-600 group-hover:bg-pink-100',
  blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-100',
}

export default function Contact() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <section className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-12 lg:py-16">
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
            <Mail className="h-3 w-3" />
            We're here to help
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
            Reach us on WhatsApp, Instagram, or email. Or send a message below
            and we'll get back to you soon.
          </p>
        </header>

        {/* Contact Methods */}
        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          {contactMethods.map((method) => {
            const Icon = method.icon
            return (
              <a
                key={method.name}
                href={method.href}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all hover:shadow-lg hover:border-gray-300"
              >
                <div
                  className={`mx-auto mb-3 inline-flex rounded-xl p-3 transition-colors ${
                    iconColors[method.color]
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-sm font-bold text-gray-900">{method.name}</p>
                <p className="mt-1 text-xs text-gray-600">
                  {method.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full"></div>
              </a>
            )
          })}
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8 lg:p-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Send us a message
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Fill out the form below and we'll respond within 24-48 hours.
            </p>
          </div>

          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                placeholder="e.g. 9876543210"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Subject <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                placeholder="How can we help you?"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={6}
                className="w-full resize-y rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition-colors focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                placeholder="Tell us more about your inquiry..."
                required
              />
            </div>

            {/* Human Verification */}
            <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-5">
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-5 w-5 text-gray-600" />
                <div className="flex-1">
                  <label className="mb-2 block text-sm font-semibold text-gray-800">
                    Human verification
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="human"
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-2 focus:ring-gray-900/20"
                      required
                    />
                    <label htmlFor="human" className="text-sm text-gray-700">
                      I am not a robot
                    </label>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    Simple human check. We'll upgrade to reCAPTCHA soon.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-[1.02]"
            >
              <span>Send Message</span>
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
        </div>

        {/* Footer Note */}
        <p className="mt-8 text-center text-xs text-gray-500">
          We typically respond within 24-48 hours • Available Monday-Friday, 9
          AM - 6 PM IST
        </p>
      </section>
    </main>
  )
}
