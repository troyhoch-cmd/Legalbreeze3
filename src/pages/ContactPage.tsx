import { ArrowUpRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { demoBookingUrl } from '../lib/demo-booking';

const contactFormUrl = 'https://dev.legalbreeze.com/contact-us/#wpforms-8';

export default function ContactPage() {
  const [params] = useSearchParams();
  const isDemoRequest = params.get('intent') === 'demo';
  const bookingUrl = isDemoRequest ? demoBookingUrl : undefined;

  return (
    <section className="design-service" aria-labelledby="demo-heading">
      <div className="editorial-wrap">
        <h1 id="demo-heading">
          {bookingUrl ? 'Book a demo' : isDemoRequest ? 'Request a demo' : 'Contact LegalBreeze'}
        </h1>
        <p className="max-w-xl">
          {bookingUrl
            ? 'Choose a time to see how LegalBreeze can fit your firm’s research, drafting, and contract review.'
            : isDemoRequest
              ? 'Use the LegalBreeze contact form to request a demo. Select “I am a Lawyer” and mention that you’d like to schedule a product demo.'
              : 'Send a message to the LegalBreeze team using our contact form.'}
        </p>
        <a className="editorial-button" href={bookingUrl ?? contactFormUrl}>
          {bookingUrl ? 'Choose a time' : isDemoRequest ? 'Open the demo request form' : 'Open the contact form'}
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
