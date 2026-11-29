/**
 * Philippine real estate formatting helpers.
 * All monetary figures use Philippine Peso (PHP / ₱) and metric area (sqm).
 */

const phpFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("en-PH", {
  maximumFractionDigits: 0,
});

export function formatPHP(amount: number): string {
  return phpFormatter.format(amount);
}

export function formatMonthlyPHP(amount: number): string {
  return `${phpFormatter.format(amount)} / mo`;
}

export function formatSqm(area: number): string {
  return `${numberFormatter.format(area)} sqm`;
}

export function formatPricePerSqm(price: number, floorAreaSqm: number): string {
  if (floorAreaSqm <= 0) return "";
  return `${phpFormatter.format(Math.round(price / floorAreaSqm))} / sqm`;
}
