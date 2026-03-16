import type { Locale } from "@/lib/i18n";

type Props = {
  phone: string;
  locale: Locale;
  tourTitle: string;
  date?: string;
  people?: number;
};

function buildText(props: Props): string {
  const parts: string[] = [];
  parts.push(`Hello! I'm interested in: ${props.tourTitle}`);
  if (props.date) {
    parts.push(`Preferred date: ${props.date}`);
  }
  if (props.people) {
    parts.push(`People: ${props.people}`);
  }
  parts.push(`Language: ${props.locale.toUpperCase()}`);
  parts.push("Please share availability and full details.");
  return parts.join("\n");
}

export function WhatsAppButton(props: Props) {
  const digits = (props.phone ?? "").replace(/[^\d]/g, "");
  const text = encodeURIComponent(buildText(props));
  const href = digits ? `https://wa.me/${digits}?text=${text}` : "#";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 48,
        padding: "0 18px",
        borderRadius: 14,
        textDecoration: "none",
        fontWeight: 800,
        background: "#111827",
        color: "#ffffff",
        width: "100%"
      }}
      aria-disabled={!digits}
      onClick={(event) => {
        if (!digits) {
          event.preventDefault();
        }
      }}
    >
      Contact via WhatsApp
    </a>
  );
}