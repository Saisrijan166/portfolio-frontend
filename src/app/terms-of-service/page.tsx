import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Portfoliooss.",
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center p-6">
        <article className="w-full space-y-6 leading-relaxed">
          <header className="space-y-2 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
              Portfoliooss
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-neutral-950">
              Terms of Service
            </h1>
          </header>

          <section className="space-y-4 rounded-2xl border border-neutral-200 p-6">
            <p>
              These Terms of Service govern your access to and use of
              Portfoliooss. By using the service, you agree to these terms.
            </p>
            <p>
              You are responsible for the accuracy of the information you submit
              and for all activity that occurs under your account. You agree not
              to use Portfoliooss for unlawful, abusive, fraudulent, or harmful
              activity.
            </p>
            <p>
              Portfoliooss provides tools to create, manage, and share
              professional portfolios. We may update, improve, suspend,
              or discontinue parts of the service when necessary to maintain,
              secure, or improve the platform.
            </p>
            <p>
              You retain ownership of the content you create and upload. By
              using the service, you grant Portfoliooss a limited right to host,
              process, display, and transmit that content solely for the purpose
              of operating the platform and making your portfolio available as
              you direct.
            </p>
            <p>
              You must not attempt to interfere with platform security, access
              accounts that are not yours, reverse engineer restricted systems,
              or misuse integrations such as sign-in providers or APIs.
            </p>
            <p>
              The service is provided on an as-is and as-available basis to the
              extent permitted by law. We do not guarantee uninterrupted
              availability, absolute accuracy, or that the service will always
              be free from defects or security risks.
            </p>
            <p>
              To the fullest extent permitted by law, Portfoliooss will not be
              liable for indirect, incidental, special, consequential, or
              punitive damages arising from your use of the service.
            </p>
            <p>
              We may suspend or terminate access if these terms are violated, if
              required by law, or if necessary to protect the service, users, or
              the platform.
            </p>
            <p>
              These Terms of Service may be updated from time to time. Continued
              use of Portfoliooss after updates become effective constitutes
              acceptance of the revised terms.
            </p>
            <p>
              If you have questions about these terms, please contact the
              Portfoliooss team through the official support channel associated
              with the service.
              Contact at portfolioos.app@gmail.com or through our contact form.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
