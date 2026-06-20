/** Y Combinator mark — orange square, white Y */
export default function YCBadge({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizes = {
    sm: "h-4 w-4 text-[9px] rounded-[3px]",
    md: "h-5 w-5 text-[11px] rounded-[4px]",
    lg: "h-7 w-7 text-[15px] rounded-[5px]",
    xl: "h-9 w-9 text-[19px] rounded-[6px]",
  };

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center bg-[#F26522] font-extrabold leading-none text-white ${sizes[size]} ${className}`}
      aria-label="Y Combinator"
    >
      Y
    </span>
  );
}
