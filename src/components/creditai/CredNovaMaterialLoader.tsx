import { CredNovaMark } from "@/components/CredNovaMark";

type Variant = "fullscreen" | "section" | "inline";

type Props = {
  variant?: Variant;
  className?: string;
};

/**
 * Branded loading state — animated logo card with orbit ring.
 * No rotating copy; avoids flash-of-text on route changes.
 */
export default function CredNovaMaterialLoader({
  variant = "fullscreen",
  className = "",
}: Props) {
  const stage = (
    <div
      className={`crednova-loader__stage ${
        variant === "section"
          ? "crednova-loader__stage--section"
          : variant === "inline"
            ? "crednova-loader__stage--inline"
            : ""
      }`}
    >
      <div className="crednova-loader__orbit" aria-hidden>
        <span className="crednova-loader__orbit-dot crednova-loader__orbit-dot--1" />
        <span className="crednova-loader__orbit-dot crednova-loader__orbit-dot--2" />
        <span className="crednova-loader__orbit-dot crednova-loader__orbit-dot--3" />
      </div>
      <div className="crednova-loader__glow" aria-hidden />
      <div className="crednova-loader__card">
        <CredNovaMark className="crednova-loader__logo" alt="" priority />
      </div>
    </div>
  );

  if (variant === "section") {
    return (
      <div className={`crednova-loader crednova-loader--section ${className}`.trim()} role="status" aria-live="polite" aria-busy="true">
        <span className="sr-only">Loading</span>
        {stage}
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <div className={`crednova-loader crednova-loader--inline ${className}`.trim()} role="status" aria-live="polite" aria-busy="true">
        <span className="sr-only">Loading</span>
        {stage}
      </div>
    );
  }

  return (
    <div className={`crednova-loader crednova-loader--fullscreen ${className}`.trim()} role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading</span>
      {stage}
    </div>
  );
}
