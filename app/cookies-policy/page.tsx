import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Cookies Policy | Supportology',
  description: 'Learn how Supportology uses cookies to improve your experience and how you can manage your cookie preferences.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://supportology.co.uk/cookies-policy',
  },
}

export default function CookiesPolicyPage() {
  return (
    <main className="w-full">
      <Navbar />
      
      <section className="section relative py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Cookies Policy
              </h1>
              <p className="text-sm text-muted-foreground">
                Last updated: July 2026
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-invert max-w-none space-y-6 text-foreground animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <section>
                <p className="text-base leading-relaxed">
                  Supportology uses cookies to help the website work properly and improve the experience for visitors.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-accent-primary mb-4">What Are Cookies?</h2>
                <p className="text-base leading-relaxed">
                  Cookies are small files placed on your device when you visit a website. They can help a website remember choices, work securely and understand how people use the site.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-accent-primary mb-4">Cookies We Use</h2>
                <p className="text-base leading-relaxed">
                  We use essential cookies that are necessary for the website to work, such as cookies that remember your cookie choice or help the site function properly.
                </p>
                <p className="text-base leading-relaxed mt-3">
                  We only use optional cookies, such as analytics or performance cookies, if you accept them.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-accent-primary mb-4">Essential Cookies</h2>
                <p className="text-base leading-relaxed">
                  Essential cookies are needed for the website to work and cannot usually be switched off. These include:
                </p>
                <ul className="list-disc list-inside space-y-2 mt-3 text-base leading-relaxed">
                  <li>Cookie consent preferences (to remember your choice)</li>
                  <li>Session management (to keep you logged in securely)</li>
                  <li>Security tokens (to protect against unauthorized access)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-accent-primary mb-4">Optional Cookies</h2>
                <p className="text-base leading-relaxed">
                  Optional cookies are used only where you agree to them. These may include:
                </p>
                <ul className="list-disc list-inside space-y-2 mt-3 text-base leading-relaxed">
                  <li>Analytics cookies (to understand how visitors use our site)</li>
                  <li>Performance cookies (to measure website performance)</li>
                  <li>Marketing cookies (to deliver relevant content)</li>
                </ul>
                <p className="text-base leading-relaxed mt-3">
                  You can accept or reject optional cookies using the cookie banner on this website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-accent-primary mb-4">Managing Cookies</h2>
                <p className="text-base leading-relaxed">
                  You can manage your cookie preferences in several ways:
                </p>
                <ul className="list-disc list-inside space-y-2 mt-3 text-base leading-relaxed">
                  <li>Use the cookie banner on this website to accept or reject optional cookies</li>
                  <li>Change or block cookies through your browser settings</li>
                  <li>Clear cookies from your device at any time</li>
                </ul>
                <p className="text-base leading-relaxed mt-3">
                  Please note that blocking essential cookies may affect the functionality of our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-accent-primary mb-4">Third-Party Services</h2>
                <p className="text-base leading-relaxed">
                  Third-party services may set cookies when you use their features, such as embedded forms, booking tools or payment pages. We will only use non-essential cookies where appropriate consent has been given.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-accent-primary mb-4">Changes to This Policy</h2>
                <p className="text-base leading-relaxed">
                  We may update this Cookies Policy from time to time. When we do, we will update the "Last updated" date at the top of this page.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-accent-primary mb-4">Contact Us</h2>
                <p className="text-base leading-relaxed">
                  If you have any questions about this Cookies Policy or how we use cookies, please contact:
                </p>
                <p className="text-base font-medium text-accent-primary mt-3">
                  help@supportology.co.uk
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
