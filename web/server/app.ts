/**
 * The Express app React Router runs in, and the realtime server next to it.
 *
 * `server.ts` loads this module through Vite in development and from the
 * server build in production, so everything that should reload with the
 * app's code is imported from here, not from `server.ts`.
 */
import { createRequestHandler } from '@react-router/express';
import express from 'express';
import { createRealtimeServer } from '@/lib/realtime.server';
import { realtime as realtimeDefinition } from '@/realtime/handler.server';

export const app = express();

app.disable('x-powered-by');
// Behind a proxy or tunnel the request's own protocol and host arrive in the
// forwarded headers. Without this, a POST through the tunnel reaches React
// Router as http://localhost while the browser's Origin says https, and its
// cross-site check aborts the action with a bare 400.
app.set('trust proxy', true);
app.use(
	createRequestHandler({
		build: () => import('virtual:react-router/server-build'),
		mode: process.env.NODE_ENV,
	}),
);

export const realtime = createRealtimeServer({ definition: realtimeDefinition });
