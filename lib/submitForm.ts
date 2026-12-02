export type FormType = "contact" | "event" | "newsletter";

export type SubmitResult = { ok: true } | { ok: false; error: string };

// Sends a form to /api/forms (which emails it through Resend).
export async function submitForm(
  type: FormType,
  data: Record<string, string>,
): Promise<SubmitResult> {
  try {
    // Trailing slash: the site uses `trailingSlash: true`, which would
    // otherwise redirect this request.
    const response = await fetch("/api/forms/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, ...data }),
    });
    const result = (await response.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
    } | null;
    if (response.ok && result?.ok) return { ok: true };
    return {
      ok: false,
      error: result?.error ?? "Something went wrong. Please try again.",
    };
  } catch {
    return {
      ok: false,
      error: "Could not reach the server. Check your connection and try again.",
    };
  }
}
