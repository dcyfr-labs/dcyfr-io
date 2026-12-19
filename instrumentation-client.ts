import * as Sentry from '@sentry/nextjs';
import { sentryDataCollection } from '@/lib/sentry-data-collection';

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? 'development',
  tracesSampleRate: process.env.NEXT_PUBLIC_VERCEL_ENV === 'production' ? 0.1 : 1.0,
  replaysSessionSampleRate: 0.01,
  replaysOnErrorSampleRate: 1.0,
  integrations: [
    Sentry.replayIntegration({ maskAllText: true, blockAllMedia: true }),
  ],
  dataCollection: sentryDataCollection,
  // v11 turns this on by default; off keeps messages without a stack trace, as in v10.
  attachStacktrace: false,
  debug: false,
});
