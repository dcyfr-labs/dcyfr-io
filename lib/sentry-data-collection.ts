import type { ExhaustiveDataCollection } from '@sentry/nextjs';

/**
 * What the Sentry SDK may attach to the events and spans it sends.
 *
 * Since v11 the SDK collects user info, cookies, request and response bodies
 * and AI inputs and outputs unless told not to. This keeps the v10 behaviour:
 * none of those are sent, and headers or query parameters that identify a
 * person are filtered.
 *
 * The type requires every category, so an SDK update that adds one fails the
 * typecheck here until someone decides about it.
 */
const IDENTIFYING_KEYS = ['forwarded', '-ip', 'remote-', 'via', '-user'];

export const sentryDataCollection: ExhaustiveDataCollection = {
  userInfo: false,
  cookies: false,
  httpHeaders: {
    request: { deny: IDENTIFYING_KEYS },
    response: { deny: IDENTIFYING_KEYS },
  },
  httpBodies: [],
  urlQueryParams: { deny: IDENTIFYING_KEYS },
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: true,
  frameContextLines: 7,
};
