/**
 * Shared domain model for the Steelman Lab.
 *
 * Imported by both the `/api/steelman` route handler (validation + model
 * output schema) and the client UI (types + limits). Keep this file free of
 * server-only imports so it stays safe to bundle on the client.
 */
import { z } from "zod";

export const STEELMAN_LIMITS = {
  claimMin: 12,
  claimMax: 600,
  attemptMin: 40,
  attemptMax: 800,
} as const;

export const steelmanModes = ["friction", "direct"] as const;
export type SteelmanMode = (typeof steelmanModes)[number];

/** Validated shape of a POST /api/steelman body. */
export const steelmanRequestSchema = z
  .object({
    claim: z
      .string({ error: "A claim is required." })
      .trim()
      .min(STEELMAN_LIMITS.claimMin, {
        error: `State your claim in at least ${STEELMAN_LIMITS.claimMin} characters.`,
      })
      .max(STEELMAN_LIMITS.claimMax, {
        error: `Claims are capped at ${STEELMAN_LIMITS.claimMax} characters.`,
      }),
    userAttempt: z
      .string()
      .trim()
      .max(STEELMAN_LIMITS.attemptMax, {
        error: `Your attempt is capped at ${STEELMAN_LIMITS.attemptMax} characters.`,
      })
      .optional(),
    mode: z.enum(steelmanModes, {
      error: 'Mode must be "friction" or "direct".',
    }),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (
      value.mode === "friction" &&
      (value.userAttempt ?? "").length < STEELMAN_LIMITS.attemptMin
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["userAttempt"],
        message: `Friction mode needs your own steelman attempt (at least ${STEELMAN_LIMITS.attemptMin} characters) before the engine responds.`,
      });
    }
  });

export type SteelmanRequest = z.infer<typeof steelmanRequestSchema>;

export const assumptionKinds = ["value", "causal premise", "priority"] as const;
export type AssumptionKind = (typeof assumptionKinds)[number];

/**
 * Schema the model is constrained to via structured outputs. Length and count
 * limits are enforced in the prompt and trimmed server-side, since numeric
 * constraints are not part of the structured-output grammar.
 */
export const steelmanModelOutputSchema = z.object({
  steelman: z.string(),
  coreAssumptions: z.array(
    z.object({
      kind: z.enum(assumptionKinds),
      statement: z.string(),
    }),
  ),
  attemptAssessment: z
    .object({
      captured: z.array(z.string()),
      slipped: z.array(z.string()),
      summary: z.string(),
    })
    .nullable(),
  frictionQuestion: z.string(),
});

export type SteelmanResult = z.infer<typeof steelmanModelOutputSchema>;
export type CoreAssumption = SteelmanResult["coreAssumptions"][number];
export type AttemptAssessment = NonNullable<SteelmanResult["attemptAssessment"]>;

/**
 * Diagnostic detail about why a request failed, safe to show visitors:
 * upstream status/type/code and the API's own message, never credentials.
 */
export type SteelmanErrorReason = {
  upstreamStatus?: number;
  /** Anthropic error type (e.g. "authentication_error") or local category. */
  type?: string;
  errorCode?: string;
  stopReason?: string;
  detail?: string;
  requestId?: string;
};

/** Body of every non-2xx JSON response from /api/steelman. */
export type SteelmanErrorBody = {
  error: {
    code:
      | "invalid_request"
      | "rate_limited"
      | "unconfigured"
      | "declined"
      | "upstream_error"
      | "internal_error";
    message: string;
    fields?: Record<string, string>;
    reason?: SteelmanErrorReason;
  };
};

export type SteelmanSuccessBody = {
  result: SteelmanResult;
  mode: SteelmanMode;
};
