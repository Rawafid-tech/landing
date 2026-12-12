export type PlanFeatureType = "NUMBER" | "BOOLEAN" | "UNLIMITED" | "TEXT";

export interface PlanTier {
  shipmentsPerMonth: number;
  monthlyPrice: number;
  yearlyPrice: number;
}

export interface PlanFeature {
  label: string;
  type: PlanFeatureType;
  number: number | null;
  enabled: boolean | null;
  text: string | null;
}

export interface PlanLimits {
  carriers: number | null;
  stores: number | null;
  users: number | null;
}

export interface PublicPlan {
  code: string;
  name: string;
  description: string | null;
  highlighted: boolean;
  customPricing: boolean;
  tiers: PlanTier[];
  features: PlanFeature[];
  limits: PlanLimits | null;
}

export interface PricingLabels {
  freeSub: string;
  custom: string;
  customSub: string;
  perMonth: string;
  perYear: string;
  monthlyEquivalent: string;
  shipmentsPerMonth: string;
  unlimitedShipments: string;
  tierLegend: string;
  unlimited: string;
  notIncluded: string;
  limits: Record<keyof PlanLimits, string>;
  popular: string;
  cta: {
    free: string;
    paid: string;
    custom: string;
  };
}

export interface PricingCopy {
  labels: PricingLabels;
  featuresHeading: string;
}

export interface PricingHrefs {
  signup: string;
  contact: string;
}

export const PLANS_PATH = "/api/public/plans";
export const PLANS_API_URL = `https://api.rawafid.site${PLANS_PATH}`;

const UNLIMITED_SHIPMENTS = 999_999;
const LIMIT_KEYS = ["carriers", "stores", "users"] as const satisfies readonly (keyof PlanLimits)[];
const FEATURE_TYPES: ReadonlySet<string> = new Set<PlanFeatureType>(["NUMBER", "BOOLEAN", "UNLIMITED", "TEXT"]);
const amountFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

const CHECK_ICON =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="pricing-check-icon block shrink-0"><path d="M20 6 9 17l-5-5" /></svg>';
const CROSS_ICON =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="pricing-cross-icon block shrink-0"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>';
const STAR_ICON =
  '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="shrink-0"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function nullableNumber(value: unknown): number | null {
  return isFiniteNumber(value) ? value : null;
}

function isPresent<T>(value: T | null): value is T {
  return value !== null;
}

function parseTier(value: unknown): PlanTier | null {
  if (!isRecord(value)) return null;
  const { shipmentsPerMonth, monthlyPrice, yearlyPrice } = value;
  if (!isFiniteNumber(shipmentsPerMonth) || !isFiniteNumber(monthlyPrice) || !isFiniteNumber(yearlyPrice)) {
    return null;
  }
  return { shipmentsPerMonth, monthlyPrice, yearlyPrice };
}

function parseFeature(value: unknown): PlanFeature | null {
  if (!isRecord(value)) return null;
  const { label, type } = value;
  if (typeof label !== "string" || !label.trim() || typeof type !== "string" || !FEATURE_TYPES.has(type)) {
    return null;
  }
  return {
    label: label.trim(),
    type: type as PlanFeatureType,
    number: nullableNumber(value.number),
    enabled: typeof value.enabled === "boolean" ? value.enabled : null,
    text: typeof value.text === "string" && value.text.trim() ? value.text.trim() : null,
  };
}

function parseLimits(value: unknown): PlanLimits | null {
  if (!isRecord(value)) return null;
  return {
    carriers: nullableNumber(value.carriers),
    stores: nullableNumber(value.stores),
    users: nullableNumber(value.users),
  };
}

function parsePlan(value: unknown): PublicPlan | null {
  if (!isRecord(value)) return null;
  const { code, name } = value;
  if (typeof code !== "string" || !code.trim() || typeof name !== "string" || !name.trim()) return null;

  const customPricing = value.customPricing === true;
  const tiers = (Array.isArray(value.tiers) ? value.tiers.map(parseTier).filter(isPresent) : []).sort(
    (a, b) => a.shipmentsPerMonth - b.shipmentsPerMonth,
  );
  if (!tiers.length && !customPricing) return null;

  return {
    code: code.trim(),
    name: name.trim(),
    description: typeof value.description === "string" && value.description.trim() ? value.description.trim() : null,
    highlighted: value.highlighted === true,
    customPricing,
    tiers,
    features: Array.isArray(value.features) ? value.features.map(parseFeature).filter(isPresent) : [],
    limits: parseLimits(value.limits),
  };
}

export function parsePlans(value: unknown): PublicPlan[] | null {
  if (!Array.isArray(value)) return null;
  const plans = value.map(parsePlan).filter(isPresent);
  return plans.length ? plans : null;
}

export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

export function formatAmount(value: number): string {
  return amountFormat.format(value);
}

export function isFreePlan(plan: PublicPlan): boolean {
  return !plan.customPricing && plan.tiers.every((tier) => tier.monthlyPrice === 0 && tier.yearlyPrice === 0);
}

export function bestAnnualSaving(plans: readonly PublicPlan[]): number | null {
  let best = 0;
  for (const plan of plans) {
    if (plan.customPricing) continue;
    for (const tier of plan.tiers) {
      if (tier.monthlyPrice <= 0 || tier.yearlyPrice <= 0) continue;
      best = Math.max(best, 1 - tier.yearlyPrice / (tier.monthlyPrice * 12));
    }
  }
  const percent = Math.round(best * 100);
  return percent >= 1 ? percent : null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function planSlug(code: string): string {
  return code.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "plan";
}

function isUnlimitedTier(tier: PlanTier): boolean {
  return tier.shipmentsPerMonth >= UNLIMITED_SHIPMENTS;
}

function shipmentsLine(tier: PlanTier, labels: PricingLabels): string {
  return isUnlimitedTier(tier)
    ? labels.unlimitedShipments
    : fillTemplate(labels.shipmentsPerMonth, { count: formatAmount(tier.shipmentsPerMonth) });
}

function renderAmount(amount: string, suffix: string, sub?: string): string {
  return (
    '<div class="flex flex-wrap items-end gap-x-2 gap-y-1">' +
    `<span class="pricing-price__amount text-[2rem] font-bold tabular-nums leading-none tracking-tight sm:text-4xl lg:text-[2.75rem]" dir="ltr">${escapeHtml(amount)}</span>` +
    `<span class="pricing-price__suffix pb-1 text-sm font-medium">${escapeHtml(suffix)}</span>` +
    "</div>" +
    (sub ? `<span class="pricing-price__sub mt-1 block text-sm font-medium">${escapeHtml(sub)}</span>` : "")
  );
}

function renderLabelPrice(label: string, sub: string): string {
  return (
    '<div class="flex flex-col gap-1">' +
    `<span class="pricing-price__amount text-[2rem] font-bold leading-none tracking-tight sm:text-4xl lg:text-[2.75rem]">${escapeHtml(label)}</span>` +
    `<span class="pricing-price__sub text-sm font-medium">${escapeHtml(sub)}</span>` +
    "</div>"
  );
}

function renderTierPrice(tier: PlanTier, labels: PricingLabels): string {
  const monthly = renderAmount(formatAmount(tier.monthlyPrice), labels.perMonth);
  const annual =
    tier.yearlyPrice > 0
      ? renderAmount(
          formatAmount(tier.yearlyPrice),
          labels.perYear,
          fillTemplate(labels.monthlyEquivalent, { amount: formatAmount(Math.round(tier.yearlyPrice / 12)) }),
        )
      : monthly;
  return (
    `<div class="pricing-price__period pricing-price__period--monthly">${monthly}</div>` +
    `<div class="pricing-price__period pricing-price__period--annual">${annual}</div>`
  );
}

function renderPrice(plan: PublicPlan, labels: PricingLabels): string {
  if (plan.customPricing) {
    return `<div class="pricing-tier">${renderLabelPrice(labels.custom, labels.customSub)}</div>`;
  }

  const free = isFreePlan(plan);
  return plan.tiers
    .map((tier, index) => {
      const price = free ? renderAmount("0", labels.perMonth, labels.freeSub) : renderTierPrice(tier, labels);
      return (
        `<div class="pricing-tier" data-tier-panel="${index}"${index > 0 ? " hidden" : ""}>` +
        price +
        `<p class="pricing-price__shipments mt-3 text-sm font-semibold">${escapeHtml(shipmentsLine(tier, labels))}</p>` +
        "</div>"
      );
    })
    .join("");
}

function renderTierPicker(plan: PublicPlan, slug: string, labels: PricingLabels): string {
  if (plan.customPricing || plan.tiers.length < 2) return "";
  const options = plan.tiers
    .map((tier, index) => {
      const text = isUnlimitedTier(tier) ? labels.unlimited : formatAmount(tier.shipmentsPerMonth);
      return (
        '<label class="pricing-tiers__option">' +
        `<input type="radio" class="visually-hidden" name="pricing-tier-${slug}" value="${index}" data-tier-input${index === 0 ? " checked" : ""} />` +
        `<span dir="ltr">${escapeHtml(text)}</span>` +
        "</label>"
      );
    })
    .join("");
  return (
    '<fieldset class="pricing-tiers" data-tier-picker hidden>' +
    `<legend class="pricing-tiers__legend text-xs font-semibold">${escapeHtml(labels.tierLegend)}</legend>` +
    `<div class="pricing-tiers__options">${options}</div>` +
    "</fieldset>"
  );
}

function featureRows(plan: PublicPlan, labels: PricingLabels): { text: string; included: boolean }[] {
  const rows: { text: string; included: boolean }[] = [];

  if (plan.limits) {
    for (const key of LIMIT_KEYS) {
      const value = plan.limits[key];
      rows.push({
        text: `${labels.limits[key]}: ${value === null ? labels.unlimited : formatAmount(value)}`,
        included: true,
      });
    }
  }

  for (const feature of plan.features) {
    switch (feature.type) {
      case "BOOLEAN":
        rows.push({ text: feature.label, included: feature.enabled !== false });
        break;
      case "UNLIMITED":
        rows.push({ text: `${feature.label}: ${labels.unlimited}`, included: true });
        break;
      case "NUMBER":
        rows.push({
          text: feature.number === null ? feature.label : `${feature.label}: ${formatAmount(feature.number)}`,
          included: true,
        });
        break;
      case "TEXT":
        rows.push({ text: feature.text ? `${feature.label}: ${feature.text}` : feature.label, included: true });
        break;
    }
  }

  return rows;
}

function renderFeatures(plan: PublicPlan, labels: PricingLabels): string {
  return featureRows(plan, labels)
    .map(
      ({ text, included }) =>
        `<li class="pricing-card__feature${included ? "" : " pricing-card__feature--off"} flex items-start gap-3 text-sm leading-relaxed">` +
        (included ? CHECK_ICON : CROSS_ICON) +
        `<span>${escapeHtml(text)}${included ? "" : `<span class="visually-hidden"> (${escapeHtml(labels.notIncluded)})</span>`}</span>` +
        "</li>",
    )
    .join("");
}

function renderCard(
  plan: PublicPlan,
  index: number,
  copy: PricingCopy,
  hrefs: PricingHrefs,
  revealed: boolean,
): string {
  const { labels } = copy;
  const slug = planSlug(plan.code);
  const nameId = `pricing-plan-${slug}-name`;
  const ctaHref = plan.customPricing ? hrefs.contact : hrefs.signup;
  const ctaLabel = plan.customPricing ? labels.cta.custom : isFreePlan(plan) ? labels.cta.free : labels.cta.paid;

  const itemClass = [
    "pricing-grid__item",
    `pricing-grid__item--${slug}`,
    plan.highlighted ? "pricing-grid__item--highlighted" : "",
    "min-w-0",
    revealed ? "is-revealed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const badge = plan.highlighted
    ? '<div class="pricing-card__badge-wrap">' +
      `<span class="pricing-popular-badge inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.6875rem] font-bold uppercase tracking-wide">${STAR_ICON}${escapeHtml(labels.popular)}</span>` +
      "</div>"
    : "";

  return (
    `<li class="${itemClass}" data-reveal style="--reveal-delay: ${index * 90}ms">` +
    `<article class="pricing-card pricing-card--${slug}${plan.highlighted ? " pricing-card--popular" : ""} group relative flex h-full flex-col" aria-labelledby="${nameId}" data-plan-card>` +
    badge +
    '<header class="pricing-card__header flex flex-col gap-4">' +
    '<div class="flex flex-col gap-1.5">' +
    `<h3 id="${nameId}" class="pricing-card__name text-xl font-bold">${escapeHtml(plan.name)}</h3>` +
    (plan.description ? `<p class="pricing-card__tagline text-sm leading-relaxed">${escapeHtml(plan.description)}</p>` : "") +
    "</div>" +
    renderTierPicker(plan, slug, labels) +
    `<div class="pricing-price min-h-[4rem] sm:min-h-[4.5rem]">${renderPrice(plan, labels)}</div>` +
    "</header>" +
    '<div class="pricing-card__divider" aria-hidden="true"></div>' +
    '<div class="pricing-card__body flex flex-1 flex-col">' +
    `<p class="visually-hidden">${escapeHtml(copy.featuresHeading)}</p>` +
    `<ul class="pricing-card__features m-0 flex flex-col gap-3 p-0" role="list">${renderFeatures(plan, labels)}</ul>` +
    "</div>" +
    '<footer class="pricing-card__footer mt-auto">' +
    `<a href="${escapeHtml(ctaHref)}" class="btn pricing-card__cta w-full ${plan.highlighted ? "btn-primary" : "btn-secondary"}">${escapeHtml(ctaLabel)}</a>` +
    "</footer>" +
    "</article>" +
    "</li>"
  );
}

export function renderPlanCards(
  plans: readonly PublicPlan[],
  copy: PricingCopy,
  hrefs: PricingHrefs,
  options: { revealed?: boolean } = {},
): string {
  return plans.map((plan, index) => renderCard(plan, index, copy, hrefs, options.revealed === true)).join("");
}
