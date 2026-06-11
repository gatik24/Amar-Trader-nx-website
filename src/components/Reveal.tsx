import { type ReactNode, type CSSProperties } from "react";
import { useReveal } from "../hooks";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
};

export default function Reveal({ children, delay = 0, className = "", as = "div" }: Props) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const style: CSSProperties = { transitionDelay: `${delay}ms` };
  const Tag = as as any;
  return (
    <Tag
      ref={ref as any}
      style={style}
      className={`reveal ${visible ? "in-view" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
