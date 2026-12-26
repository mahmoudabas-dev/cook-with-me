import { appendFile } from 'node:fs/promises';
import path from 'node:path';
import { apiError, json, withApi } from '@/lib/api.server';
import logger from '@/lib/logger.server';

/**
 * The contact form's destination.
 *
 * Delivery goes through whichever channel the deployment is configured with, in
 * this order: `CONTACT_WEBHOOK_URL` (any endpoint that accepts JSON),
 * `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`, or nothing. Nothing is the case the
 * handler must not hide: when no channel is configured it answers 503 with the
 * plain email address, so the page can tell the visitor to email instead of
 * pretending the message went somewhere. A copy is written to disk first
 * (`CONTACT_STORE_PATH`) so a failed delivery does not lose what someone typed.
 */
const CONTACT_TO = 'hello.tedweb@gmail.com';

const text = (value: unknown, max: number): string =>
	typeof value === 'string' ? value.trim().slice(0, max) : '';

const looksLikeEmail = (value: string): boolean => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(value);

type Message = { name: string; email: string; message: string; receivedAt: string };

const deliver = async (payload: Message): Promise<boolean> => {
	const webhook = process.env.CONTACT_WEBHOOK_URL;
	const token = process.env.TELEGRAM_BOT_TOKEN;
	const chatId = process.env.TELEGRAM_CHAT_ID;

	if (webhook) {
		const response = await fetch(webhook, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(payload),
		});

		return response.ok;
	}

	if (token && chatId) {
		const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({
				chat_id: chatId,
				text: `Cook With Me — new message\n\nFrom: ${payload.name} <${payload.email}>\n\n${payload.message}`,
			}),
		});

		return response.ok;
	}

	return false;
};

export const action = withApi(async ({ request }) => {
	if (request.method !== 'POST') {
		return apiError(405, 'Use POST for this endpoint.');
	}

	const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;

	if (!body) {
		return apiError(400, 'That message could not be read.');
	}

	// Honeypot: a field no person fills in. Answer success so a bot learns nothing.
	if (text(body.website, 100)) {
		return json({ ok: true });
	}

	const name = text(body.name, 80);
	const email = text(body.email, 160);
	const message = text(body.message, 4000);

	if (name.length < 2) {
		return apiError(400, 'Please add a name so the reply reaches the right person.');
	}

	if (!looksLikeEmail(email)) {
		return apiError(400, 'That email address does not look complete.');
	}

	if (message.length < 10) {
		return apiError(400, 'Please add a little more detail to the message.');
	}

	const payload: Message = { name, email, message, receivedAt: new Date().toISOString() };

	try {
		await appendFile(
			process.env.CONTACT_STORE_PATH ?? path.join(process.cwd(), 'contact-messages.jsonl'),
			`${JSON.stringify(payload)}\n`,
		);
	} catch (error) {
		logger.error('contact: could not store message', error instanceof Error ? error.stack : undefined);
	}

	let delivered = false;

	try {
		delivered = await deliver(payload);
	} catch (error) {
		logger.error('contact: delivery failed', error instanceof Error ? error.stack : undefined);
	}

	if (!delivered) {
		return json(
			{
				ok: false,
				email: CONTACT_TO,
				message: `We could not send that automatically. Please email ${CONTACT_TO} directly.`,
			},
			{ status: 503 },
		);
	}

	return json({ ok: true });
});
