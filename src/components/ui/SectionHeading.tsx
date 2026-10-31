import { RevealText } from "./RevealText";

type Props = {
  kicker: string;
  title: string;
  text?: string;
  id?: string;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ kicker, title, text, id, light, align = "left", className = "" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`kicker ${light ? "!text-brass-light" : ""} ${center ? "justify-center" : ""}`}>{kicker}</p>
      <RevealText as="h2" id={id} className={`mt-5 text-h2 ${light ? "text-ivory" : "text-ink"}`}>
        {title}
      </RevealText>
      {text && (
        <p className={`mt-6 max-w-2xl text-lead ${center ? "mx-auto" : ""} ${light ? "text-ivory/75" : "text-muted"}`}>{text}</p>
      )}
    </div>
  );
}
