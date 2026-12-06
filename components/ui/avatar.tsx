export type AvatarSize = "sm" | "md" | "lg";

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-12 w-12 text-base",
  lg: "h-16 w-16 text-xl",
};

interface AvatarProps {
  initials: string;
  size?: AvatarSize;
  className?: string;
}

export function Avatar({
  initials,
  size = "md",
  className = "",
}: AvatarProps) {
  return (
    <div
      aria-hidden="true"
      className={[
        "inline-flex shrink-0 items-center justify-center rounded-full font-display font-extrabold tracking-tight select-none",
        SIZE_CLASSES[size],
        className || "bg-orchid text-ink",
      ].join(" ")}
    >
      {initials.slice(0, 2).toUpperCase()}
    </div>
  );
}
