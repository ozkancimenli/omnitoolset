import Link from 'next/link';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Contact', description: 'Contact OmniToolset by email with feedback, bug reports, tool requests or privacy questions.', alternates: { canonical: '/contact' } };

export default function Contact() {
  return (
    <article className="prose">
      <h1>Contact</h1>
      <p>Found a bug, want a new tool, or have a question about privacy or advertising on this site? We read every message.</p>
      <h2>Email</h2>
      <p>Write to <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.</p>
      <h2>Reporting a bug</h2>
      <p>To help us fix a problem quickly, please include:</p>
      <ul>
        <li>the name of the tool and what you were trying to do,</li>
        <li>what happened and what you expected to happen,</li>
        <li>your browser and device, for example Chrome on Windows or Safari on iPhone.</li>
      </ul>
      <p>Please do not attach the file you were working on if it contains personal information. Our tools process files in your browser, so we never see them, and we do not need them to investigate most problems.</p>
      <h2>Tool requests</h2>
      <p>Tell us which task you would like a free tool for and how you would use it. Requests from visitors decide which tools we build next.</p>
      <h2>Privacy questions</h2>
      <p>Our <Link href="/privacy">privacy policy</Link> explains what data the site collects, how advertising cookies work and how to opt out. For anything it does not answer, email us at the address above.</p>
      <h2>Developers</h2>
      <p>You can also report bugs or suggest tools by <a href={SITE.contactUrl}>opening an issue on GitHub</a>.</p>
    </article>
  );
}
