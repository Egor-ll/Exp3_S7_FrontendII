export const money = (n) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(n);
export const dateLabel = (value) =>
  new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "short" }).format(
    new Date(value + "T12:00:00"),
  );
export const img = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
