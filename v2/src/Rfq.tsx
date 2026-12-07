import { useEffect, useState, useRef } from "react";
import { content, Lang } from "./content";
import { fields, metadata } from "./contract";
import { endpoint, live } from "./backend";
export function Rfq({ lang }: { lang: Lang }) {
  const t = content(lang),
    [ready, setReady] = useState(false),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    lock = useRef(false);
  useEffect(() => {
    setReady(true);
    function reset() {
      lock.current = false;
      setBusy(false);
    }
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);
  useEffect(() => setMessage(""), [lang]);
  return (
    <section id="rfq" className="split">
      <div>
        <small>04 / RFQ</small>
        <h2>{t.sendRequirement}</h2>
        <p>{live ? t.rfqIntro : t.preview}</p>
        <details>
          <summary>{t.copyChecklist}</summary>
          <pre>{t.template}</pre>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(t.template);
                setMessage(t.copiedStatus);
              } catch {
                setMessage(t.copyBlocked);
              }
            }}
          >
            {t.copyChecklist}
          </button>
          <p role="status">{message}</p>
        </details>
      </div>
      <form
        method="post"
        action={live ? endpoint : "/__review_only__"}
        aria-busy={busy}
        aria-describedby="privacy"
        onSubmit={e => {
          if (!live || lock.current) {
            e.preventDefault();
            return;
          }
          const form = e.currentTarget;
          for (const [key, value] of Object.entries(
            metadata(lang, new URL(location.href), document.referrer)
          )) {
            const field = form.elements.namedItem(key) as HTMLInputElement;
            field.value = value;
          }
          lock.current = true;
          setBusy(true);
        }}
      >
        {fields.map(([name, label, maxLength, required, autoComplete]) => {
          const props = {
            name,
            maxLength,
            required,
            autoComplete: autoComplete || undefined,
            placeholder: t[
              ("form" +
                label.replace(/^form/, "").replace(/^./, x => x.toUpperCase()) +
                "Placeholder") as keyof typeof t
            ] as string
          };
          return (
            <label key={name} className={maxLength > 500 ? "wide" : ""}>
              {t[label]}
              {required ? " *" : ""}
              {maxLength > 500 ? (
                <textarea {...props} rows={4} />
              ) : (
                <input {...props} type={name === "email" ? "email" : "text"} />
              )}
            </label>
          );
        })}
        {[
          "language",
          "source_page",
          "referrer",
          "campaign",
          "outreach_source",
          "submission_type"
        ].map(n => (
          <input key={n} type="hidden" name={n} />
        ))}
        <p className="wide" id="privacy">
          {t.formPrivacy}
        </p>
        <button className="wide" disabled={!ready || busy || !live}>
          {!live ? t.preview : busy ? t.formSubmitting : t.formSubmit}
        </button>
      </form>
    </section>
  );
}
