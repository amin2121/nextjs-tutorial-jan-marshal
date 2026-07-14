const idDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

export function formatDateId(timestamp: number) {
  return idDateFormatter.format(new Date(timestamp));
}
