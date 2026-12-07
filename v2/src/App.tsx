import { useState, useEffect } from "react";
import { brand } from "./brand";
import { names, content, capabilities, Lang } from "./content";
import proof from "./proof.json";
import { Art } from "./Art";
import { Rfq } from "./Rfq";
export function App({ initial }: { initial: Lang }) {
  const [lang, set] = useState(initial),
    [theme, design] = useState("A");
  const t = content(lang),
    p = proof[lang];
  function switchTo(l: Lang) {
    set(l);
    try {
      localStorage.setItem("leano-language", l);
    } catch {}
  }
  useEffect(() => {
    const u = new URL(location.href),
      q = u.searchParams;
    let l = q.get("lang");
    if (!l && u.pathname === "/") {
      try {
        l = localStorage.getItem("leano-language");
      } catch {}
    }
    if (l && Object.hasOwn(names, l)) switchTo(l as Lang);
    const v = q.get("design") || document.body.dataset.design;
    if (v === "B" || v === "C") design(v);
  }, []);
  useEffect(() => {
    document.documentElement.lang = t.locale;
    document.title = brand.name + " — " + t.label;
    document
      .querySelector("meta[name=description]")
      ?.setAttribute("content", t.lead);
    const url = brand.origin + (lang === "en" ? "" : lang + "/");
    document.querySelector("link[rel=canonical]")?.setAttribute("href", url);
    const schema = document.querySelector('script[type="application/ld+json"]');
    if (schema)
      schema.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: brand.name,
        url,
        description: t.lead,
        inLanguage: t.locale
      });
  }, [lang]);
  return (
    <div className={"site " + theme} id="top">
      <a className="skip" href="#main">
        {t.skipLink}
      </a>
      <header>
        <a className="logo" href="#top">
          {brand.name}
        </a>
        <nav>
          <a href="#capabilities">{t.services}</a>
          <a href="#selected-rfq-work">{t.work}</a>
        </nav>
        <select
          aria-label="Language / 语言"
          value={lang}
          onChange={e => {
            const l = e.target.value as Lang;
            const u = new URL(location.href);
            u.searchParams.set("lang", l);
            if (location.protocol !== "file:")
              history.replaceState(null, "", u);
            switchTo(l);
          }}
        >
          {Object.entries(names).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <a className="btn" href="#rfq">
          RFQ ↘
        </a>
      </header>
      <main id="main">
        <section className="hero">
          <div>
            <small>
              <i />
              {t.label}
            </small>
            <h1>{t.title}</h1>
            <p>{t.lead}</p>
            <a className="btn" href="#rfq">
              {t.sendRequirement} ↘
            </a>
          </div>
          <Art theme={theme} />
        </section>
        <section id="capabilities" className="split">
          <div>
            <small>01 / {brand.name}</small>
            <h2>{t.services}</h2>
            <p>{t.footerNote}</p>
          </div>
          <ol>
            {capabilities.map((k, i) => (
              <li key={k}>
                <small>0{i + 1}</small>
                {t.items[k]}
              </li>
            ))}
          </ol>
        </section>
        <section id="process">
          <small>02 / {brand.name}</small>
          <h2>{t.process}</h2>
          <div className="steps">
            {([1, 2, 3, 4, 5] as const).map(i => (
              <article key={i}>
                <small>0{i} →</small>
                <h3>{t[`process${i}Title`]}</h3>
                <p>{t[`process${i}Body`]}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="selected-rfq-work" className="split">
          <div>
            <small>03 / {t.work}</small>
            <h2>{p.Title}</h2>
            <p>{p.Situation}</p>
          </div>
          <div>
            <h3>{p.DecisionLabel}</h3>
            <p>{p.Decision}</p>
            <h3>{p.OutcomeLabel}</h3>
            <p>{p.Outcome}</p>
            <details>
              <summary>{p.ActionsLabel}</summary>
              <ul>
                {([1, 2, 3, 4, 5, 6, 7] as const).map(i => (
                  <li key={i}>{p[`Action${i}`]}</li>
                ))}
              </ul>
            </details>
          </div>
        </section>
        <Rfq lang={lang} />
      </main>
      <footer>
        <strong>{brand.name}</strong>
        <span id="principle">{t.principleBody2}</span>
        <a href="#top">{t.backToTop} ↑</a>
      </footer>
    </div>
  );
}
