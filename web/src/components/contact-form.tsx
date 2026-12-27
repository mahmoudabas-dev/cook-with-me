import { useState } from 'react';
import { Send } from 'lucide-react';

const CONTACT_EMAIL = 'hello.tedweb@gmail.com';

type State = { status: 'idle' | 'sending' | 'sent' | 'error'; message?: string };

/**
 * Delivery goes to FormSubmit's AJAX endpoint, which forwards the message to the
 * site's own address without any server of ours in the middle. The first real
 * submission triggers a one-time confirmation email; until that is confirmed,
 * FormSubmit queues nothing, so the page says so plainly and keeps the email
 * address visible. If FormSubmit refuses, the message is not lost: the visitor
 * gets the address with their text still in the box, and a Web3Forms key can be
 * configured as a second route.
 */


/**
 * The site's own endpoint. Answers 2xx only when the message actually left; a
 * 503 means no channel is configured, which is a reason to try the next route,
 * not to tell the visitor it worked.
 */
async function sendViaServer(payload: Payload): Promise<boolean> {
	try {
		const response = await fetch('/api/contact', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({
				name: payload.name,
				email: payload.email,
				message: payload.message,
				website: payload.website,
			}),
		});

		return response.ok;
	} catch {
		return false;
	}
}

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

type Payload = { name: string; email: string; message: string; website: string; _subject: string };

/** True only when the message actually left: FormSubmit answers { success: "true" }. */
async function sendViaFormSubmit(payload: Payload): Promise<boolean> {
	try {
		const response = await fetch(FORMSUBMIT_ENDPOINT, {
			method: 'POST',
			headers: { 'content-type': 'application/json', accept: 'application/json' },
			body: JSON.stringify({
				name: payload.name,
				email: payload.email,
				message: payload.message,
				_subject: payload._subject,
				_captcha: 'false',
			}),
		});

		if (!response.ok) return false;

		const body = (await response.json().catch(() => ({}))) as { success?: string | boolean };

		return body.success === true || body.success === 'true';
	} catch {
		return false;
	}
}

/**
 * Second route, only when a key is configured. Web3Forms takes the same fields
 * and answers { success: true }. The key is public by design; it is not a secret.
 */
async function sendViaWeb3Forms(payload: Payload): Promise<boolean> {
	const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

	if (!key) return false;

	try {
		const response = await fetch('https://api.web3forms.com/submit', {
			method: 'POST',
			headers: { 'content-type': 'application/json', accept: 'application/json' },
			body: JSON.stringify({
				access_key: key,
				subject: payload._subject,
				name: payload.name,
				email: payload.email,
				message: payload.message,
			}),
		});
		const body = (await response.json().catch(() => ({}))) as { success?: boolean };

		return body.success === true;
	} catch {
		return false;
	}
}

export function ContactForm() {
	const [state, setState] = useState<State>({ status: 'idle' });

	const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		setState({ status: 'sending' });

		const payload = {
			name: String(form.get('name') ?? ''),
			email: String(form.get('email') ?? ''),
			message: String(form.get('message') ?? ''),
			website: String(form.get('website') ?? ''),
			_subject: 'Cook With Me — new message',
		};

		// Honeypot: a field no person fills in. Pretend it worked; nothing is sent.
		if (payload.website) {
			setState({ status: 'sent' });
			event.currentTarget.reset();

			return;
		}

		// The server route is the best path: it delivers through Telegram when the
		// deployment has a token, and says so honestly when it does not.
		const served = await sendViaServer(payload);

		if (served) {
			setState({ status: 'sent' });
			event.currentTarget.reset();

			return;
		}

		const sent = await sendViaFormSubmit(payload);

		if (sent) {
			setState({ status: 'sent' });
			event.currentTarget.reset();

			return;
		}

		const second = await sendViaWeb3Forms(payload);

		if (second) {
			setState({ status: 'sent' });
			event.currentTarget.reset();

			return;
		}

		setState({ status: 'error', message: `The message did not send. Your text is still in the box — please email ${CONTACT_EMAIL}.` });
	};

	return (
		<section className="contact-form-section">
			<h2>Send a message</h2>
			<p>
				Found an error in a substitution, a measurement that does not add up, or something that reads badly? Tell us the
				ingredient and the recipe you were cooking. You can also email{' '}
				<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> directly.
			</p>
			<p className="quiet-note">
				The form delivers straight from this site. If that is unavailable, it falls back to FormSubmit, a free forwarding
				service, where the first message you send triggers one confirmation email; once that link is clicked, every message
				after it lands normally. If neither works, the page tells you and keeps what you wrote.
			</p>
			<form className="contact-form js-only" onSubmit={onSubmit}>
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
