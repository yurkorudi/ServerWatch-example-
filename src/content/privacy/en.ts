import { BRAND } from '../../config/brand';
import type { ContentDocument } from '../content.types';

/**
 * English version of the privacy policy. Keep it in sync with uk.ts.
 * Before publishing: fill in every [placeholder] and get the text reviewed by a lawyer.
 */
export const privacyEn: ContentDocument = {
  eyebrow: 'Privacy Policy',
  title: 'Privacy policy',
  intro: `What data ${BRAND.name} collects, why it is needed and how you can control it.`,
  updatedAt: 'December 7, 2026',
  sections: [
    {
      id: 'controller',
      title: '1. Who processes the data',
      blocks: [
        {
          kind: 'paragraph',
          text: 'The data controller is [Full name of the sole proprietor / company name]. Data is processed under the Law of Ukraine “On Personal Data Protection” and, for users in the EU, under the GDPR.',
        },
      ],
    },
    {
      id: 'data',
      title: '2. What we collect',
      blocks: [
        {
          kind: 'list',
          items: [
            'Account data: name, email, Telegram username (if you linked it).',
            'Server metrics: CPU, RAM, disk and network load, IP address, OS version.',
            'GitHub data: names of the repositories and branches you granted access to, and build logs.',
            'Payment information: payment status and amount. Card data is processed by LiqPay — we never receive or store it.',
          ],
        },
      ],
    },
    {
      id: 'purposes',
      title: '3. Why we use it',
      blocks: [
        {
          kind: 'list',
          items: [
            'To provide the service: show metrics, run deploys, send alerts.',
            'To accept payments and meet accounting requirements.',
            'To protect accounts from unauthorized access.',
            'To answer support requests.',
          ],
        },
        { kind: 'note', text: 'We do not sell personal data and do not use it for third-party advertising.' },
      ],
    },
    {
      id: 'third-parties',
      title: '4. Who data may be shared with',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Only with providers the service cannot work without, and only to the extent needed: LiqPay (payments), GitHub (repository access), Telegram (alerts), DigitalOcean (VPS rental) and the platform’s hosting provider.',
        },
      ],
    },
    {
      id: 'security',
      title: '5. How we protect data',
      blocks: [
        {
          kind: 'list',
          items: [
            'Data is transferred over HTTPS only.',
            'Secret environment variables are stored encrypted and never printed to logs.',
            'Two-factor authentication (TOTP) is available.',
            'Staff access to data is restricted and logged.',
          ],
        },
      ],
    },
    {
      id: 'retention',
      title: '6. Retention',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Account data is kept while the account is active. Metrics and logs are kept for the period of your plan. After an account is deleted its data is removed within 30 days, except payment records we are required to keep by law.',
        },
      ],
    },
    {
      id: 'cookies',
      title: '7. Cookies and the chat assistant',
      blocks: [
        {
          kind: 'paragraph',
          text: 'We only use strictly necessary cookies and the browser’s local storage for signing in and interface settings (for example, the chosen language). The chat assistant on the website answers from our documentation. Your messages in it are not stored on a server.',
        },
      ],
    },
    {
      id: 'rights',
      title: '8. Your rights',
      blocks: [
        {
          kind: 'list',
          items: [
            'Get information about which of your data we process.',
            'Correct inaccurate data or delete your account together with its data.',
            'Withdraw consent to data processing.',
            'File a complaint with the Ukrainian Parliament Commissioner for Human Rights.',
          ],
        },
        { kind: 'paragraph', text: `To use these rights, write to ${BRAND.supportEmail}.` },
      ],
    },
    {
      id: 'changes',
      title: '9. Changes to this policy',
      blocks: [
        {
          kind: 'paragraph',
          text: 'We will notify you of material changes by email or in your account at least 14 days before they take effect.',
        },
      ],
    },
  ],
};
