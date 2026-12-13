const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizeFullName(name: string): string {
  return name.trim().replace(/\s+/g, " ");
}

export type WaitlistValidationResult =
  | {
      ok: true;
      data: {
        fullName: string;
        email: string;
      };
    }
  | {
      ok: false;
      error: string;
    };

export function validateWaitlistInput(input: {
  fullName?: unknown;
  email?: unknown;
}): WaitlistValidationResult {
  if (typeof input.fullName !== "string" || typeof input.email !== "string") {
    return { ok: false, error: "Full name and email address are required." };
  }

  const fullName = normalizeFullName(input.fullName);
  const email = normalizeEmail(input.email);

  if (fullName.length < 2) {
    return {
      ok: false,
      error: "Please enter your full name (at least 2 characters).",
    };
  }

  if (fullName.length > 120) {
    return {
      ok: false,
      error: "Full name must be 120 characters or fewer.",
    };
  }

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return {
      ok: false,
      error: "Please enter a valid email address.",
    };
  }

  return {
    ok: true,
    data: { fullName, email },
  };
}
