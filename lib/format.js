const TIME_ZONE = "Asia/Jakarta";

const shortDate = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: TIME_ZONE,
});

const longDate = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: TIME_ZONE,
});

const clock = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: TIME_ZONE,
});

function parse(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDateShort(value) {
  const date = parse(value);
  if (!date) return "-";
  return shortDate.format(date).replace(/\./g, "");
}

export function formatDateLong(value) {
  const date = parse(value);
  if (!date) return "-";
  return longDate.format(date);
}

export function formatDateTime(value) {
  const date = parse(value);
  if (!date) return "-";
  const day = shortDate.format(date).replace(/\./g, "");
  const time = clock.format(date).replace(/[.:]/g, ":");
  return `${day} ${time}`;
}
