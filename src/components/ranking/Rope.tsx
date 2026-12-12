interface Props {
  /** "long" hangs the first plaque, "short" links the following ones. */
  variant?: "short" | "long";
}

const SIZES = {
  short: { width: 9, height: 30 },
  long: { width: 12, height: 110 },
} as const;

export function Rope({ variant = "short" }: Props) {
  const { width, height } = SIZES[variant];

  return (
    <span
      aria-hidden="true"
      className={`tavern-rope tavern-rope--${variant}`}
      style={{ width, height }}
    />
  );
}
