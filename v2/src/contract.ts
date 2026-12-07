export const fields = [
  ["company", "formCompany", 160, true, "organization"],
  ["email", "formEmail", 254, true, "email"],
  ["name", "formName", 120, false, "name"],
  ["phone", "formPhone", 80, false, "tel"],
  ["requirement", "formRequirement", 4000, true, ""],
  ["quantity", "quantity", 120, false, ""],
  ["destination", "destination", 180, true, ""],
  ["deadline", "deadline", 160, false, ""],
  ["additional_requirements", "formAdditional", 3000, false, ""]
] as const;
export function metadata(language: string, url: URL, referrer: string) {
  const p = url.searchParams;
  return {
    language: language.slice(0, 10),
    source_page: (url.pathname + url.search).slice(0, 1000),
    referrer: referrer.slice(0, 1000),
    campaign: (p.get("utm_campaign") || p.get("campaign") || "").slice(0, 200),
    outreach_source: (
      p.get("utm_source") ||
      p.get("outreach_source") ||
      p.get("source") ||
      ""
    ).slice(0, 200),
    submission_type:
      p.get("controlled_test") === "1" ? "controlled_test" : "rfq"
  };
}
