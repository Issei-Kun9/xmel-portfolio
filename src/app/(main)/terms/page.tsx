import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/kit/kit";
import MailtoLink from "@/components/shared/mailto-link";
import { CONTACT_EMAIL, PHONE_DISPLAY } from "@/lib/market";

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Service | XMEL Automations",
  description:
    "The terms for using xmelautomations.xyz, the apps and integrations XMEL Automations provides, and the websites, automations and SEO we build for clients.",
});

/**
 * Plain-language terms. Project specifics (scope, price, pilot, timelines) live
 * in each client's written quote, which these terms sit underneath.
 */
const UPDATED = "15 December 2026";

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Terms" }]}
        eyebrow="Legal"
        title="Terms of"
        italic="service."
        lede={`The rules for using our site, our apps and the work we do for you. Plain language, no surprises. Last updated ${UPDATED}.`}
      />

      <section className="paper relative py-14 sm:py-20">
        <div className="prose-custom max-w-[760px] mx-auto px-4 sm:px-6">
          <h2>Who we are and what these terms cover</h2>
          <p>
            These terms are an agreement between you and XMEL Automations (&ldquo;XMEL&rdquo;, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;), run by Yashwardhan Chauhan in India. They cover <strong>xmelautomations.xyz</strong>{" "}
            and its offer pages, the apps and integrations we provide (including any that ask you to sign in with
            Google or another account), and the AI automation, website and SEO services we deliver. By using the
            site, connecting an account, or accepting a quote from us, you agree to these terms. If you are
            accepting for a business, you confirm you are allowed to bind it.
          </p>
          <p>
            Our <a href="/privacy">Privacy Policy</a> explains how we handle personal information, and forms part
            of these terms.
          </p>

          <h2>Using the website</h2>
          <p>
            You may browse the site and use its tools, such as the ROI calculator, for your own business. Prices and
            examples on the site are a guide: the price that applies to you is the one in your written quote. Please
            don&apos;t copy the site&apos;s content or design for commercial use, try to break or overload it, or
            use it to send spam or unlawful material.
          </p>

          <h2>Apps and connected accounts</h2>
          <p>
            Some of our apps and automations work by connecting to accounts you own, such as Google Calendar, Gmail,
            Google Sheets, WhatsApp or your CRM. When you connect one:
          </p>
          <ul>
            <li>you confirm the account is yours or you are authorised to connect it;</li>
            <li>you allow the app to act only within the permissions shown on the provider&apos;s consent screen, and only to run the features you turned on;</li>
            <li>you remain bound by that provider&apos;s own terms, for example Google&apos;s Terms of Service;</li>
            <li>you can disconnect at any time from the provider&apos;s account settings or by emailing us, and the app will stop working with that account.</li>
          </ul>
          <p>
            You are responsible for what you ask an automation to do. That includes making sure you have permission
            to contact the leads and customers it messages or calls, and that those messages comply with the laws
            that apply to you, such as rules on consent for calls, texts and marketing email.
          </p>

          <h2>Quotes, payment and the pilot</h2>
          <ul>
            <li>
              Each project starts with a written quote (by email, WhatsApp or a proposal document). It sets out the
              scope, price, payment schedule and timeline. If the quote and these terms disagree, the quote wins.
            </li>
            <li>
              Setup fees, monthly fees and deposits are payable as the quote says. Third-party usage, such as call,
              SMS, WhatsApp or AI model usage, is billed at cost unless the quote says otherwise. Taxes such as GST
              are added where they apply.
            </li>
            <li>
              Where your quote includes a pilot or a refundable deposit, its conditions are the ones written in your
              quote.
            </li>
            <li>
              Monthly services run month to month. You can cancel with notice before the next billing date, and we
              stop the service at the end of the paid month. Fees already paid for a month that has started are not
              refunded unless your quote says so.
            </li>
            <li>If an invoice is unpaid for more than 14 days after its due date, we may pause the service until it is settled.</li>
          </ul>

          <h2>What we need from you</h2>
          <p>
            To deliver on time we need timely access to the accounts, content, logins and decisions the project
            depends on. Delays on your side can move the timeline. You are responsible for the accuracy of the
            information, images and text you give us, and for having the right to use them.
          </p>

          <h2>Who owns what</h2>
          <ul>
            <li>
              <strong>Your content and data</strong> stay yours. You give us permission to use them only to do the
              work and run the services you asked for.
            </li>
            <li>
              <strong>Websites we build for you</strong> belong to you once paid in full, including the design and
              content made specifically for you.
            </li>
            <li>
              <strong>Our tools and know-how</strong>, including reusable code, templates, workflows and automations
              we use across clients, remain ours. You receive a licence to use them for as long as you use the
              service they are part of.
            </li>
            <li>
              Unless you tell us not to, we may name your business and show the work in our portfolio. We will never
              publish your private data or results without your permission.
            </li>
          </ul>

          <h2>Third-party services</h2>
          <p>
            Our work relies on services run by others, such as Google, Meta (WhatsApp), Twilio, OpenAI, Vercel and
            hosting, domain and payment providers. We choose them carefully but don&apos;t control them. Their
            outages, price changes or policy changes can affect the service, and we are not responsible for them.
            We will tell you and help find a workaround when one affects you.
          </p>

          <h2>AI features</h2>
          <p>
            Our automations use AI to write and send replies, hold conversations and qualify leads. AI can make
            mistakes. We design the systems with guardrails and you can review how they behave, but you should not
            rely on them for legal, medical or financial advice, or for decisions that need a person&apos;s
            judgement.
          </p>

          <h2>Results</h2>
          <p>
            We work hard to bring you more leads, faster responses and better rankings, and we share honest numbers.
            But results depend on your market, offer and many things outside our control, including search engines
            and ad platforms, so we cannot guarantee a specific number of leads, sales or rankings unless your quote
            says so in writing.
          </p>

          <h2>Liability</h2>
          <p>
            The site and services are provided with reasonable skill and care, but otherwise &ldquo;as is&rdquo;. To
            the extent the law allows, we are not liable for indirect or consequential losses such as lost profits,
            lost data or lost business, and our total liability for any claim is limited to the amount you paid us in
            the three months before it arose. Nothing in these terms limits liability that cannot be limited by law,
            or your rights as a consumer where those apply.
          </p>

          <h2>Ending the relationship</h2>
          <p>
            You can stop using the site, disconnect your accounts or cancel a service at any time, as described
            above. We may suspend or end access if these terms are seriously broken, for example for misuse,
            unlawful messaging or non-payment, after telling you why where we can. On request when a service ends,
            we will hand over the content and data that belong to you.
          </p>

          <h2>Changes to these terms</h2>
          <p>
            We may update these terms as our services change and will revise the date at the top. If a change
            materially affects a service you pay for, we will tell you before it takes effect. The terms in place
            when you accepted a quote continue to apply to that project.
          </p>

          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of India. We will always try to resolve a disagreement directly
            first. If we can&apos;t, the courts of India have jurisdiction, without affecting any right you have to
            bring a claim where you live.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms? Contact Yashwardhan Chauhan at <MailtoLink email={CONTACT_EMAIL} /> or on
            WhatsApp at {PHONE_DISPLAY}.
          </p>
        </div>
      </section>
    </>
  );
}
