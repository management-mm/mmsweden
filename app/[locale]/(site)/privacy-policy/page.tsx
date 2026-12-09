import type { Metadata } from 'next';

import type { AppLocale } from '@i18n/config';
import { createPageMetadata } from '@i18n/seo';

type Props = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return createPageMetadata({
    locale,
    path: '/privacy-policy',
    title: 'Privacy Policy | Meat Machines & MMS Fastigheter',
    description:
      'Read the privacy policy for Meat Machines and MMS Fastigheter and learn how we handle personal data, analytics, cookies, and Meta advertising.',
  });
}

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 text-sm leading-6 text-gray-800">
      <h1 className="mb-2 text-3xl font-semibold">Privacy Policy</h1>

      <p className="mb-6 text-lg font-medium">
        Meat Machines &amp; MMS Fastigheter
      </p>

      <p className="mb-4">
        This Privacy Policy applies to Meat Machines and MMS Fastigheter. We
        respect your privacy and are committed to protecting your personal data.
        This policy explains how we collect, use, store, and protect your
        personal data when you visit our website, contact us, or interact with
        our advertising campaigns.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">
        1. Information We Collect
      </h2>

      <p className="mb-4">
        We may collect personal information that you voluntarily provide when
        contacting us, submitting an inquiry, or completing a form through our
        website or advertising campaigns.
      </p>

      <p className="mb-4">This information may include:</p>

      <ul className="mb-4 list-disc pl-6">
        <li>Full name</li>
        <li>Email address</li>
        <li>Phone number</li>
        <li>Company name</li>
        <li>Information related to your inquiry</li>
        <li>Other information you voluntarily provide</li>
      </ul>

      <h2 className="mt-8 mb-2 text-xl font-semibold">
        2. How We Use Your Information
      </h2>

      <p className="mb-4">
        We may use your personal data for the following purposes:
      </p>

      <ul className="mb-4 list-disc pl-6">
        <li>Responding to your inquiries and requests</li>
        <li>Providing information about our products and services</li>
        <li>Contacting you regarding your submitted inquiry</li>
        <li>Managing customer relationships</li>
        <li>Improving our website and services</li>
        <li>Measuring advertising performance where permitted</li>
        <li>Complying with applicable legal obligations</li>
      </ul>

      <h2 className="mt-8 mb-2 text-xl font-semibold">
        3. Facebook and Instagram Advertising
      </h2>

      <p className="mb-4">
        Meat Machines and MMS Fastigheter may use advertising services provided
        by Meta Platforms, including Facebook and Instagram, to promote our
        products, properties, and services.
      </p>

      <p className="mb-4">
        When you submit your information through a Facebook or Instagram Lead
        Ads form, we may receive personal information such as your name, email
        address, phone number, and other information you choose to provide.
      </p>

      <p className="mb-4">
        We use this information to respond to your inquiries, provide relevant
        information about our products and services, and follow up on your
        requests.
      </p>

      <p className="mb-4">
        Meta may also process your personal data in accordance with its own
        privacy policy. You can learn more about how Meta handles personal data
        at:
      </p>

      <p className="mb-4">
        <a
          href="https://www.facebook.com/privacy/policy/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          Meta Privacy Policy
        </a>
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">
        4. Use of Google Analytics
      </h2>

      <p className="mb-4">
        We use Google Analytics, a web analytics service provided by Google, to
        understand how visitors use our website and improve the user experience.
      </p>

      <p className="mb-4">Google Analytics may collect information such as:</p>

      <ul className="mb-4 list-disc pl-6">
        <li>Pages visited</li>
        <li>Time spent on the website</li>
        <li>Device and browser information</li>
        <li>Approximate geographic location</li>
        <li>Website interaction and usage information</li>
        <li>Cookie and device identifiers</li>
      </ul>

      <p className="mb-4">
        Google Analytics is only loaded after you have provided your consent
        through our cookie banner.
      </p>

      <p className="mb-4">
        For more information about how Google processes personal data, please
        visit:
      </p>

      <p className="mb-4">
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          Google Privacy Policy
        </a>
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">
        5. Legal Basis for Processing
      </h2>

      <p className="mb-4">
        We process personal data in accordance with the General Data Protection
        Regulation (GDPR). Depending on the purpose of processing, our legal
        basis may include:
      </p>

      <ul className="mb-4 list-disc pl-6">
        <li>Your consent</li>
        <li>Taking steps at your request before entering into a contract</li>
        <li>Performance of a contract</li>
        <li>Our legitimate business interests</li>
        <li>Compliance with legal obligations</li>
      </ul>

      <h2 className="mt-8 mb-2 text-xl font-semibold">6. Consent</h2>

      <p className="mb-4">
        We only load Google Analytics after you have given your consent via the
        cookie banner. You can accept or reject analytics tracking when visiting
        the website.
      </p>

      <p className="mb-4">
        Your choice is stored in your browser using local storage. You have the
        right to withdraw your consent at any time without affecting the
        lawfulness of processing carried out before your withdrawal.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">
        7. Cookies and Local Storage
      </h2>

      <p className="mb-4">
        This website uses cookies and local storage for essential functionality
        and, with your consent, analytics purposes.
      </p>

      <p className="mb-4">
        Non-essential analytics cookies are only used after you have provided
        your consent.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">
        8. Data Sharing and Third-Party Services
      </h2>

      <p className="mb-4">
        We may share personal data with service providers that support our
        business operations, website functionality, communications, analytics,
        and advertising activities.
      </p>

      <p className="mb-4">
        Where personal data is transferred outside the European Economic Area
        (EEA), appropriate safeguards must be applied in accordance with
        applicable data protection legislation.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">9. Data Retention</h2>

      <p className="mb-4">
        We retain personal data only for as long as necessary to fulfill the
        purposes for which it was collected, manage customer relationships,
        respond to inquiries, and comply with applicable legal obligations.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">10. Data Security</h2>

      <p className="mb-4">
        We are committed to protecting your personal data and take appropriate
        technical and organizational measures to protect it against unauthorized
        access, disclosure, alteration, or loss.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">11. Your Rights</h2>

      <p className="mb-4">
        Under the General Data Protection Regulation (GDPR), you have the right,
        subject to applicable legal conditions, to:
      </p>

      <ul className="mb-4 list-disc pl-6">
        <li>Access your personal data</li>
        <li>Request correction of inaccurate personal data</li>
        <li>Request deletion of your personal data</li>
        <li>Request restriction of processing</li>
        <li>Object to the processing of your personal data</li>
        <li>Request data portability</li>
        <li>Withdraw your consent at any time</li>
        <li>Object to direct marketing</li>
        <li>Lodge a complaint with a supervisory authority</li>
      </ul>

      <p className="mb-4">
        In Sweden, you can contact the Swedish Authority for Privacy Protection
        (Integritetsskyddsmyndigheten, IMY) at:
      </p>

      <p className="mb-4">
        <a
          href="https://www.imy.se/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          www.imy.se
        </a>
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">12. Contact</h2>

      <p className="mb-4">
        If you have any questions about this Privacy Policy, the processing of
        your personal data, or wish to exercise your data protection rights,
        please contact us.
      </p>

      <p className="mb-2 font-semibold">Meat Machines &amp; MMS Fastigheter</p>

      <p className="mb-2">Sweden</p>

      <p className="mb-4">
        Email:{' '}
        <a href="mailto:home@mmsweden.se" className="text-blue-600 underline">
          home@mmsweden.se
        </a>
      </p>

      <h2 className="mt-8 mb-2 text-xl font-semibold">
        13. Changes to This Policy
      </h2>

      <p>
        We may update this Privacy Policy from time to time to reflect changes
        in our business practices, services, or legal requirements. Any changes
        will be published on this page.
      </p>
    </main>
  );
}
