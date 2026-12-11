export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");
export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
