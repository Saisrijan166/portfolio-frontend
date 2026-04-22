import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for PortfolioOS.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center p-6">
        <article className="w-full space-y-6 leading-relaxed">
          <header className="space-y-2 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
              PortfolioOS
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-neutral-950">
              Privacy Policy
            </h1>
          </header>

          <section className="space-y-4 rounded-2xl border border-neutral-200 p-6">
            <p>
              PortfolioOS respects your privacy. This Privacy Policy explains
              how we collect, use, and protect information when you use our
              website and services.
            </p>
            <p>
              We may collect information you provide directly, such as your
              name, email address, portfolio content, profile details, and any
              files or links you choose to add to your account. We may also
              collect limited technical information needed to operate the
              service, including browser type, device information, IP address,
              and usage activity.
            </p>
            <p>
              We use this information to provide and improve PortfolioOS,
              support authentication, maintain account security, respond to
              requests, and keep the platform functioning reliably.
            </p>
            <p>
              If you choose to sign in with Google, we only use the information
              required to authenticate your account and support the sign-in
              experience. We do not change your Google account data, and we do
              not use Google user data for unrelated purposes.
            </p>
            <p>
              We may use service providers and infrastructure partners to host,
              secure, and operate the platform. Information may be processed by
              those providers only as necessary to deliver the service.
            </p>
            <p>
              We do not sell your personal information. We may disclose
              information if required by law, to protect our rights, or to
              prevent fraud, abuse, or security issues.
            </p>
            <p>
              We take reasonable measures to protect your information, but no
              method of transmission or storage is completely secure. You are
              responsible for maintaining the confidentiality of your account
              credentials.
            </p>
            <p>
              You may request updates to or deletion of your information, subject
              to legal, operational, and security requirements. Public content
              you intentionally publish through your portfolio may remain visible
              until removed by you or your account is deleted.
            </p>
            <p>
              PortfolioOS may update this Privacy Policy from time to time. Any
              changes will be posted on this page with an updated effective
              date.
            </p>
            <p>
              For privacy-related questions, please contact the PortfolioOS
              team using the contact details provided through the service or
              your official support channel.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
