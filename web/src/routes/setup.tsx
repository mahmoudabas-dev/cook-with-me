import { chmodSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { Form, useActionData, useLoaderData } from 'react-router';

/**
 * One-time Telegram setup for the contact form, for the preview server only.
 *
 * The bot token is a server secret: it must never reach a client bundle, a log
 * line or an error message. This route is disabled unless ENABLE_SETUP=1, so a
 * production deploy does not expose it, and it is not in the sitemap, so the
 * static snapshot never contains it.
 */
const ENABLED = (): boolean => process.env.ENABLE_SETUP === '1';
const ENV_FILE = path.resolve(process.cwd(), '.env');

const readEnv = (): Record<string, string> => {
	const out: Record<string, string> = {};

	if (!existsSync(ENV_FILE)) return out;

	for (const line of readFileSync(ENV_FILE, 'utf8').split('\n')) {
		const match = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());

		if (match) out[match[1]] = match[2];
	}

	return out;
};

const writeEnv = (values: Record<string, string>): void => {
	const current = readEnv();
	const merged = { ...current, ...values };
	const body = Object.entries(merged)
		.map(([key, value]) => `${key}=${value}`)
		.join('\n');

	writeFileSync(ENV_FILE, `${body}\n`, { mode: 0o600 });
	// The mode above only applies when the file is created, so set it every time.
	chmodSync(ENV_FILE, 0o600);
};

type TelegramUpdate = {
	message?: { chat?: { id?: number; first_name?: string; username?: string }; text?: string };
	channel_post?: { chat?: { id?: number; title?: string } };
};

export async function loader({ request }: { request: Request }) {
	if (!ENABLED()) throw new Response('Not found', { status: 404 });

	const url = new URL(request.url);

	return {
		enabled: true,
		hasToken: Boolean(process.env.TELEGRAM_BOT_TOKEN),
		chatId: process.env.TELEGRAM_CHAT_ID ?? '',
		justSaved: url.searchParams.get('saved') === '1',
	};
}

export async function action({ request }: { request: Request }) {
	if (!ENABLED()) throw new Response('Not found', { status: 404 });

	const form = await request.formData();
	const token = String(form.get('token') ?? '').trim();
	const intent = String(form.get('intent') ?? 'save');

	// Re-discover the chat id with the token already stored, without retyping it.
	const existing = process.env.TELEGRAM_BOT_TOKEN ?? readEnv().TELEGRAM_BOT_TOKEN ?? '';
	const activeToken = token || existing;

	if (!activeToken) {
		return { ok: false, error: 'Paste the bot token first.', chatId: process.env.TELEGRAM_CHAT_ID ?? '' };
	}

	try {
		const meResponse = await fetch(`https://api.telegram.org/bot${activeToken}/getMe`);
		const me = (await meResponse.json()) as { ok?: boolean; result?: { username?: string } };

		if (me.ok) {
			// The token is good, so keep it now: waiting for a chat id would lose
			// a token Ted has already pasted and made him paste it again.
			writeEnv({ TELEGRAM_BOT_TOKEN: activeToken, TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID ?? readEnv().TELEGRAM_CHAT_ID ?? '' });
			process.env.TELEGRAM_BOT_TOKEN = activeToken;
		}

		if (!me.ok) {
			// Never echo the API response: it can contain the token in the URL.
			return { ok: false, error: 'Telegram rejected that token. Check it and try again.', chatId: '' };
		}

		const updatesResponse = await fetch(`https://api.telegram.org/bot${activeToken}/getUpdates?limit=20`);
		const updates = (await updatesResponse.json()) as { ok?: boolean; result?: TelegramUpdate[] };

		const chats = (updates.result ?? [])
			.map(u => u.message?.chat ?? u.channel_post?.chat)
			.filter((chat): chat is { id?: number; first_name?: string; username?: string; title?: string } => Boolean(chat?.id));

		const latest = chats.at(-1);
		const chatId = latest?.id ? String(latest.id) : '';

		if (!chatId) {
			return {
				ok: false,
				error: `The token is saved and works${me.result?.username ? ` (bot @${me.result.username})` : ''}, but Telegram has ${chats.length} message${chats.length === 1 ? '' : 's'} from a chat it can see. Send that bot any message, then press "Find my chat id again".`,
				chatId: '',
				bot: me.result?.username ?? '',
			};
		}

		// Persist, and put it in this process so /api/contact works without a restart.
		writeEnv({ TELEGRAM_BOT_TOKEN: activeToken, TELEGRAM_CHAT_ID: chatId });
		process.env.TELEGRAM_BOT_TOKEN = activeToken;
		process.env.TELEGRAM_CHAT_ID = chatId;

		return { ok: true, chatId, bot: me.result?.username ?? '', error: '', intent };
	} catch {
		return { ok: false, error: 'Could not reach Telegram. Nothing was saved.', chatId: '' };
	}
}

export default function Setup() {
	const data = useLoaderData<typeof loader>();
	const result = useActionData<typeof action>();

	return (
		<main className="section" style={{ maxWidth: 620 }}>
			<span className="eyebrow">SERVER SETUP</span>
			<h1>Telegram for the contact form</h1>
			<p>
				Paste the bot token here once. It is written to a gitignored <code>.env</code> on this server only, and the server
				uses it to find your chat id from the message you already sent the bot. The token never reaches the browser bundle
				or the static build.
			</p>

			{result && (
				<div className={result.ok ? 'setup-ok' : 'setup-error'} role="status">
					{result.ok
						? `Saved. Bot @${result.bot} will deliver to chat ${result.chatId}.`
						: result.error}
				</div>
			)}

			<form method="post" className="setup-form">
				<label htmlFor="token">Bot token</label>
				<input id="token" name="token" type="password" autoComplete="off" placeholder={data.hasToken ? 'A token is already saved' : '123456789:AA...'} />
				<div className="setup-actions">
					<button className="button" type="submit" name="intent" value="save">Save token and find chat id</button>
					<button className="button ghost" type="submit" name="intent" value="refresh">Find my chat id again</button>
				</div>
			</form>

			<p className="quiet-note">
				Current chat id: <strong>{data.chatId || 'not set yet'}</strong>
				{data.chatId ? ' — correct it by sending the bot another message and pressing "Find my chat id again".' : ''}
			</p>
			<p className="quiet-note">
				Once this is saved, the contact form delivers through Telegram and answers with the email address only when a send
				actually fails.
			</p>
		</main>
	);
}
