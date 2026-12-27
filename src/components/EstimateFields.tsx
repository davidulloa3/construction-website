import { useSyncExternalStore } from "react";
const subscribe = () => () => {};
const preview = () => location.hostname.endsWith(".vercel.app");
const endpoint =
  "https://ulloa-nurture-production.up.railway.app/webhook/formspree";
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
    sms_consent: data.has("sms_consent"),
    email_consent: data.has("email_consent"),
    consent_version: "estimate-v1",
    website: field("website"),
  };
  const contents = JSON.stringify(payload);
  const prior = attempts.get(form);
  const id = prior?.contents === contents ? prior.id : crypto.randomUUID();
  attempts.set(form, { contents, id });
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, submission_id: id }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Unable to confirm");
  const result = await response.json();
  if (
    result?.success !== true ||
    typeof result.lead_id !== "string" ||
    !leadId.test(result.lead_id)
  )
    throw new Error("Unable to confirm");
  return true;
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
      <fieldset>
        <legend>Optional follow-up from Ulloa Construction</legend>
        <label>
          <input type="checkbox" name="sms_consent" />I agree to receive up to
          four automated texts about this estimate. Message and data rates may
          apply. Reply STOP to opt out.
        </label>
        {email && (
          <label>
            <input type="checkbox" name="email_consent" />
            Email me up to four estimate follow-ups. I can unsubscribe at any
            time.
          </label>
        )}
        <p>
          Consent is optional and is not required for an estimate or purchase.
        </p>
      </fieldset>
    </div>
  );
}
