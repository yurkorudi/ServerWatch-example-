import { BRAND } from '../../config/brand';
import type { ContentDocument } from '../content.types';

/**
 * English version of the public offer.
 * The Ukrainian text (uk.ts) is the legally binding one; keep them in sync.
 * Before publishing: fill in every [placeholder] and get the text reviewed by a lawyer.
 */
export const termsEn: ContentDocument = {
  eyebrow: 'Terms of Service',
  title: 'Public offer',
  intro: `This document is a public offer to enter into an agreement for access to the ${BRAND.name} service. By signing up or paying for a plan you accept all the terms below.`,
  updatedAt: 'December 7, 2026',
  sections: [
    {
      id: 'general',
      title: '1. General provisions',
      blocks: [
        {
          kind: 'paragraph',
          text: 'This offer is a public agreement under Articles 633, 641 and 642 of the Civil Code of Ukraine and the Law of Ukraine “On Electronic Commerce”. The provider is [Full name of the sole proprietor / company name] (the “Provider”).',
        },
        {
          kind: 'paragraph',
          text: 'The offer is accepted by creating an account or by the first payment for a plan. From the moment of acceptance the agreement is concluded.',
        },
        {
          kind: 'note',
          text: 'In case of any discrepancy between the language versions, the Ukrainian version prevails.',
        },
      ],
    },
    {
      id: 'definitions',
      title: '2. Definitions',
      blocks: [
        {
          kind: 'list',
          items: [
            `Service — the ${BRAND.name} web platform for server monitoring and web project deployment.`,
            'User — an individual or legal entity that has accepted this offer.',
            'Plan — a package of service features with a set price and term.',
            `Agent — the ${BRAND.name} program the User installs on their server.`,
          ],
        },
      ],
    },
    {
      id: 'subject',
      title: '3. Subject of the agreement',
      blocks: [
        {
          kind: 'paragraph',
          text: 'The Provider gives the User access to the service within the chosen plan, and the User agrees to use the service under these terms and to pay for paid plans on time.',
        },
      ],
    },
    {
      id: 'payment',
      title: '4. Prices and payment',
      blocks: [
        {
          kind: 'list',
          items: [
            'Current plan prices are listed on the website in the Pricing section.',
            'Payment is made in advance by card via the LiqPay payment service.',
            'The subscription renews automatically for the next period until the User cancels it.',
            'VPS rental is billed separately at the infrastructure provider’s rates.',
            'The Provider may change prices with at least 14 days’ notice. The new price applies from the next billing period.',
          ],
        },
      ],
    },
    {
      id: 'refunds',
      title: '5. Cancellation and refunds',
      blocks: [
        {
          kind: 'list',
          items: [
            'Auto-renewal can be cancelled at any time in Billing; access remains until the end of the paid period.',
            'Within 14 calendar days of the first payment for a plan the User may cancel the subscription and get a full refund.',
            'After this period, payments for a partial period are not refunded.',
            'VPS payments are not refunded, as these are third-party services.',
            `Refunds are made to the card used for payment within 10 business days of a request to ${BRAND.supportEmail}.`,
          ],
        },
      ],
    },
    {
      id: 'provider-duties',
      title: '6. Rights and obligations of the Provider',
      blocks: [
        {
          kind: 'list',
          items: [
            'Keep the service running and provide technical support within the plan.',
            'Announce planned maintenance in advance.',
            'Not share User data with third parties except as described in the Privacy Policy.',
            'Suspend access if the User breaches these terms.',
          ],
        },
      ],
    },
    {
      id: 'user-duties',
      title: '7. Rights and obligations of the User',
      blocks: [
        {
          kind: 'list',
          items: [
            'Provide accurate data when signing up and keep passwords and tokens secret.',
            'Not host illegal content, malware or phishing pages through the service.',
            'Not use the service for attacks, spam or cryptocurrency mining.',
            'Be solely responsible for the contents of their repositories and servers.',
          ],
        },
      ],
    },
    {
      id: 'liability',
      title: '8. Liability',
      blocks: [
        {
          kind: 'paragraph',
          text: 'The service is provided “as is”. The Provider is not liable for outages caused by the User, infrastructure providers or force majeure. The Provider’s total liability is limited to the amount the User paid for the last paid month.',
        },
      ],
    },
    {
      id: 'personal-data',
      title: '9. Personal data',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Personal data is processed under the Law of Ukraine “On Personal Data Protection” and the Privacy Policy published on the website.',
        },
      ],
    },
    {
      id: 'term',
      title: '10. Term and changes',
      blocks: [
        {
          kind: 'paragraph',
          text: 'The agreement is valid until the account is deleted. The Provider may change these terms by publishing a new version on the website at least 14 days before it takes effect. Continued use of the service means acceptance of the new version.',
        },
      ],
    },
    {
      id: 'requisites',
      title: '11. Provider details',
      blocks: [
        {
          kind: 'list',
          items: [
            'Name: [Full name of the sole proprietor / company name]',
            'Tax ID / EDRPOU code: [number]',
            'Address: [registered address]',
            `Email: ${BRAND.supportEmail}`,
          ],
        },
      ],
    },
  ],
};
