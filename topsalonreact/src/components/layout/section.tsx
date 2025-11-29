import { type ComponentPropsWithRef, type ReactNode, forwardRef } from "react";
import { cn } from "@/lib/utils";

type BaseProps = {
  className?: string;
  children: ReactNode;
};

export const Container = ({
  className,
  children,
  ...rest
}: BaseProps & ComponentPropsWithRef<"div">) => (
  <div className={cn("ts-container", className)} {...rest}>
    {children}
  </div>
);

type SectionProps<T extends keyof JSX.IntrinsicElements = "section"> = {
  id?: string;
  as?: T;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithRef<T>, "as" | "className" | "children" | "id">;

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ id, as: Tag = "section", className, children, ...rest }, ref) => (
    <Tag ref={ref as never} id={id} className={cn("ts-section", className)} {...rest}>
      {children}
    </Tag>
  ),
);

Section.displayName = "Section";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) => (
  <div
    className={cn(
      "flex flex-col gap-3",
      align === "center" ? "text-center items-center" : "text-left items-start",
      className,
    )}
  >
    {eyebrow ? (
      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-primary)]">
        {eyebrow}
      </span>
    ) : null}
    <h2 className="m-0 text-4xl md:text-5xl">{title}</h2>
    {subtitle ? (
      <p className="max-w-2xl text-base md:text-lg text-[var(--text-secondary)]">
        {subtitle}
      </p>
    ) : null}
  </div>
);
