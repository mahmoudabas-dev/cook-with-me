import { useState } from 'react';
import { Send } from 'lucide-react';

const CONTACT_EMAIL = 'hello.tedweb@gmail.com';

type State = { status: 'idle' | 'sending' | 'sent' | 'error'; message?: string };

/**
 * Posts to `/api/contact`. The email address is always on the page next to the
 * form, so a failed or unconfigured delivery still leaves the visitor a route
 * that works — the form never silently swallows a message.
 */
export function ContactForm() {
	const [state, setState] = useState<State>({ status: 'idle' });

	const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		setState({ status: 'sending' });

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({
					name: form.get('name'),
					email: form.get('email'),
					message: form.get('message'),
					website: form.get('website'),
				}),
			});
			const body = (await response.json().catch(() => ({}))) as { message?: string };

			if (response.ok) {
				setState({ status: 'sent' });
				event.currentTarget.reset();

				return;
			}

			setState({ status: 'error', message: body.message ?? `Please email ${CONTACT_EMAIL} instead.` });
		} catch {
			setState({ status: 'error', message: `The message did not send. Please email ${CONTACT_EMAIL}.` });
		}
	};

	return (
		<section className="contact-form-section">
			<h2>Send a message</h2>
			<p>
				Found an error in a substitution, a measurement that does not add up, or something that reads badly? Tell us the
				ingredient and the recipe you were cooking. You can also email{' '}
				<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> directly.
			</p>
			<form className="contact-form" onSubmit={onSubmit}>
				<label>
					Your name
					<input name="name" required minLength={2} maxLength={80} autoComplete="name" />
				</label>
				<label>
					Email
					<input name="email" type="email" required maxLength={160} autoComplete="email" />
				</label>
				<label>
					Message
					<textarea name="message" required minLength={10} maxLength={4000} rows={6} />
				</label>
				{/* Honeypot: hidden from people, filled only by bots. */}
				<div className="contact-honeypot" aria-hidden="true">
					<label>
						Website
						<input name="website" tabIndex={-1} autoComplete="off" />
					</label>
				</div>
				<button className="button" type="submit" disabled={state.status === 'sending'}>
					<Send size={16} /> {state.status === 'sending' ? 'Sending…' : 'Send message'}
				</button>
				{state.status === 'sent' && (
					<p className="contact-status" role="status">
						Sent. We read every message and reply to the address you gave.
					</p>
				)}
				{state.status === 'error' && (
					<p className="contact-status contact-status-error" role="alert">
						{state.message}
					</p>
				)}
			</form>
		</section>
	);
}
