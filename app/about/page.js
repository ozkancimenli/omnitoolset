import Link from 'next/link';

export const metadata = { title: 'About', description: 'OmniToolset builds free, private online tools that run entirely in your browser.', alternates: { canonical: '/about' } };

export default function About() {
  return (
    <article className="prose">
      <h1>About OmniToolset</h1>
      <p>OmniToolset is a collection of free online tools for everyday tasks — compressing images, merging PDFs, making QR codes, formatting JSON and more.</p>
      <p>We built it around one principle: <strong>your files should not have to leave your computer to be converted</strong>. Many free converters upload documents to their servers. Every OmniToolset tool runs in your browser instead, using modern web technology, so it is private by design and often faster.</p>
      <h2>What you will find here</h2>
      <p>The tools cover six areas: image tools (compress, convert, resize, crop, watermark and remove photo metadata), PDF tools (merge, split, rotate, remove pages and turn images into a PDF), text tools, developer tools such as a JSON formatter and timestamp converter, design tools like a QR code and favicon generator, and everyday calculators for loans, discounts, tips, dates and percentages.</p>
      <p>Alongside the tools we publish <Link href="/blog">practical guides</Link> that explain the task itself: which image format to use, how to calculate a percentage, how big a social media image should be, and how to create a strong password.</p>
      <h2>How the tools work</h2>
      <p>When you open a file in an OmniToolset tool, your browser reads it and does the work on your own device. The result is created locally and downloaded straight from your browser. There is no upload step, which is why the tools also work with confidential documents and keep working on a slow connection once the page has loaded.</p>
      <h2>How the site is funded</h2>
      <p>The tools are free, with no accounts, watermarks or daily limits. The site is supported by advertising, kept away from the tools themselves so it does not get in your way. Our <Link href="/privacy">privacy policy</Link> explains how advertising cookies work and how to opt out.</p>
      <p>Missing a tool you need? <Link href="/contact">Tell us</Link> — new tools are added regularly.</p>
    </article>
  );
}
