import { useEffect, useRef, useState, useSyncExternalStore } from "react";
const subscribe = () => () => {};
const preview = () => location.hostname.endsWith(".vercel.app");
const endpoint =
  "https://ulloa-nurture-production.up.railway.app/webhook/formspree";
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type ChallengeApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
type ChallengeWindow = Window & {
  turnstile?: ChallengeApi;
  ulloaTurnstileReady?: () => void;
};
let challengePromise: Promise<ChallengeApi> | undefined;
function loadChallenge(): Promise<ChallengeApi> {
  const w = window as ChallengeWindow;
  if (challengePromise) return challengePromise;
  challengePromise = new Promise((resolve, reject) => {
    if (w.turnstile) { resolve(w.turnstile); return; }
    const script = document.createElement("script");
    const fail = () => {
      clearTimeout(timer);
      script.remove();
      delete w.ulloaTurnstileReady;
      reject(new Error("Verification unavailable"));
    };
    const timer = window.setTimeout(fail, 15000);
    w.ulloaTurnstileReady = () => {
      clearTimeout(timer);
      delete w.ulloaTurnstileReady;
      if (w.turnstile) resolve(w.turnstile);
      else fail();
    };
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=ulloaTurnstileReady";
    script.async = true;
    script.onerror = fail;
    document.head.appendChild(script);
  });
  challengePromise.catch(() => { challengePromise = undefined; });
  return challengePromise;
}
function VerificationWidget({ disabled }: { disabled: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "verified" | "unavailable">("waiting");
  useEffect(() => {
    const element = container.current;
    if (!element || disabled || !siteKey) return;
    let disposed = false;
    let api: ChallengeApi | undefined;
    let id: string | undefined;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      void loadChallenge().then((loaded) => {
        if (disposed) return;
        api = loaded;
        id = loaded.render(element, {
          sitekey: siteKey,
          action: "estimate",
          size: element.clientWidth < 300 ? "compact" : "flexible",
          appearance: "interaction-only",
          callback: () => setState("verified"),
          "expired-callback": () => setState("waiting"),
          "error-callback": () => setState("unavailable"),
        });
        element.dataset.challengeId = id;
      }).catch(() => { if (!disposed) setState("unavailable"); });
    };
    let observer: IntersectionObserver | undefined;
    observer = typeof IntersectionObserver === "undefined" ? undefined :
      new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer?.disconnect();
          start();
        }
      }, { rootMargin: "300px" });
    if (observer) observer.observe(element);
    else start();
    return () => {
      disposed = true;
      observer?.disconnect();
      if (api && id) api.remove(id);
      delete element.dataset.challengeId;
    };
  }, [disabled]);
  if (disabled) return null;
  return (
    <div>
      <div ref={container} />
      {(!siteKey || state === "unavailable") && (
        <p role="status">Online verification is unavailable. Please refresh or call us directly.</p>
      )}
      {siteKey && state === "waiting" && <p role="status">Please complete the security check before submitting.</p>}
    </div>
  );
}

const attempts = new WeakMap<
  HTMLFormElement,
  { contents: string; id: string }
>();
const leadId =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function submitEstimate(
  form: HTMLFormElement,
  service: string,
  message: string,
) {
  const data = new FormData(form);
  const field = (key: string) => String(data.get(key) || "").trim();
  const input = form.elements.namedItem("phone") as HTMLInputElement;
  const digits = field("phone")
    .replace(/\D/g, "")
    .replace(/^1(?=\d{10}$)/, "");
  if (
    !/^\+?[0-9 ().-]{10,24}$/.test(field("phone")) ||
    !/^[2-9]\d{2}[2-9]\d{6}$/.test(digits) ||
    /^(\d)\1+$/.test(digits)
  ) {
    input.setCustomValidity("Enter a valid 10-digit US phone number.");
    input.addEventListener("input", () => input.setCustomValidity(""), {
      once: true,
    });
    input.reportValidity();
    return false;
  }
  if (!field("name") || preview()) throw new Error("Submission unavailable");
  const payload = {
    name: field("name"),
    phone: "+1" + digits,
    email: field("email"),
    service,
    message,
    city: field("city"),
    sms_consent: false,
    email_consent: data.has("email_consent"),
    consent_version: "estimate-v1",
    website: field("website"),
  };
  const challengeToken = field("cf-turnstile-response");
  if (!siteKey || !challengeToken) throw new Error("Please complete verification");
  const contents = JSON.stringify(payload);
  const prior = attempts.get(form);
  const id = prior?.contents === contents ? prior.id : crypto.randomUUID();
  attempts.set(form, { contents, id });
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, submission_id: id, turnstile_token: challengeToken }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error("Unable to confirm");
    const result = await response.json();
    if (
      result?.success !== true ||
      typeof result.lead_id !== "string" ||
      !leadId.test(result.lead_id)
    ) throw new Error("Unable to confirm");
    return true;
  } finally {
    // A verification token is single-use. Keep the same submission id for safe retries.
    const widget = form.querySelector<HTMLElement>("[data-challenge-id]");
    try {
      if (widget?.dataset.challengeId)
        (window as ChallengeWindow).turnstile?.reset(widget.dataset.challengeId);
    } catch { /* The form may have unmounted. */ }
  }
}

export function EstimateFields({
  city = false,
  email = true,
}: {
  city?: boolean;
  email?: boolean;
}) {
  const disabled = useSyncExternalStore(subscribe, preview, () => false);
  return (
    <div className="preferences">
      {disabled && (
        <p role="note">Preview only. Estimate requests are disabled.</p>
      )}
      {city && (
        <label>
          Project city (optional)
          <input
            className="block mt-2 w-full px-4 h-12"
            name="city"
            autoComplete="address-level2"
            maxLength={100}
          />
        </label>
      )}
      <input
        hidden
        tabIndex={-1}
        autoComplete="off"
        name="website"
        aria-label="Leave empty"
      />
      {email && (
        <fieldset>
          <legend>Optional follow-up from Ulloa Construction</legend>
          <label>
            <input type="checkbox" name="email_consent" />
            Email me up to four estimate follow-ups. I can unsubscribe at any time.
          </label>
          <p>Consent is optional and is not required for an estimate or purchase.</p>
        </fieldset>
      )}
      <VerificationWidget disabled={disabled} />
    </div>
  );
}
