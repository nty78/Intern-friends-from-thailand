import React from "react";

interface ButtonProps {
  label?: React.ReactNode;
  classNames?: string | string[];
  full?: boolean;
  impact?: "bold" | "light" | "outlined" | "none";
  size?: "icon" | "small" | "medium" | "large";
  shape?: "square" | "rounded" | "pill";
  tone?: "primary" | "danger" | "success" | "warning" | "info" | "light" | "white";
  shadow?: "none" | "small" | "medium" | "large";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

const baseClasses =
  "space-x-2 ring-1 font-semibold focus:outline-none cursor-pointer flex items-center justify-center hover:ring-1 hover:ring-offset-1 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 transition ";

const impactClasses: Record<NonNullable<ButtonProps["tone"]>, Record<NonNullable<ButtonProps["impact"]>, string>> = {
  primary: {
    bold: "bg-primary ring-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary",
    light: "bg-primary/20 ring-primary/20 text-primary hover:bg-primary/30 focus:ring-primary",
    none: "bg-transparent ring-transparent text-primary hover:bg-primary/10 focus:ring-primary",
    outlined: "ring-primary text-primary hover:bg-primary/20",
  },
  danger: {
    bold: "bg-destructive ring-destructive text-white hover:bg-destructive/90 focus:ring-destructive",
    light: "bg-destructive/20 ring-destructive/20 text-destructive hover:bg-destructive/30 focus:ring-destructive",
    none: "bg-transparent ring-transparent hover:bg-destructive/10 focus:ring-destructive",
    outlined: "ring-destructive text-destructive hover:bg-destructive/20",
  },
  success: {
    bold: "bg-green-500 ring-green-500 text-green-950 hover:bg-green-600 focus:ring-green-500",
    light: "bg-green-500/20 ring-green-500/20 text-green-600 hover:bg-green-500/30 focus:ring-green-500",
    none: "bg-transparent ring-transparent text-green-600 hover:bg-green-500/10 focus:ring-green-500",
    outlined: "ring-green-500 text-green-500 hover:bg-green-500/20",
  },
  warning: {
    bold: "bg-yellow-500 ring-yellow-500 text-yellow-950 hover:bg-yellow-600 focus:ring-yellow-500",
    light: "bg-yellow-500/20 ring-yellow-500/20 text-yellow-600 hover:bg-yellow-500/30 focus:ring-yellow-500",
    none: "bg-transparent ring-transparent text-yellow-600 hover:bg-yellow-500/10 focus:ring-yellow-500",
    outlined: "ring-yellow-500 text-yellow-500 hover:bg-yellow-500/20",
  },
  info: {
    bold: "bg-violet-500 ring-violet-500 text-white hover:bg-violet-600 focus:ring-violet-500",
    light: "bg-violet-500/20 ring-violet-500/20 text-violet-600 hover:bg-violet-500/30 focus:ring-violet-500",
    none: "bg-transparent ring-transparent text-violet-600 hover:bg-violet-500/10 focus:ring-violet-500",
    outlined: "ring-violet-500 text-violet-500 hover:bg-violet-500/20",
  },
  light: {
    bold: "bg-muted ring-muted text-muted-foreground hover:bg-muted/90 focus:ring-muted",
    light: "bg-muted/20 ring-muted/20 text-muted-foreground hover:bg-muted focus:ring-muted",
    none: "bg-transparent ring-transparent text-muted-foreground hover:bg-muted focus:ring-muted",
    outlined: "ring-muted text-muted-foreground hover:bg-muted/20",
  },
  white: {
    bold: "bg-white ring-white text-black/80 hover:bg-white/70 hover:text-black/80 focus:ring-white",
    light: "bg-white/70 ring-white/70 text-black/80 hover:bg-white hover:text-black/80 focus:ring-white",
    none: "bg-transparent ring-transparent text-black/80 hover:bg-white hover:text-black/80 focus:ring-white",
    outlined: "ring-border text-black hover:bg-gray-200/20",
  },
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  icon: "p-2 text-sm",
  small: "px-3 py-2 text-sm h-9",
  medium: "px-5 py-2.5 text-base h-10",
  large: "px-7 py-3.5 text-xl",
};

const shapeClasses: Record<NonNullable<ButtonProps["shape"]>, string> = {
  square: "rounded-none",
  rounded: "rounded-lg",
  pill: "rounded-full",
};

const shadowClasses: Record<NonNullable<ButtonProps["shadow"]>, string> = {
  none: "",
  small: "shadow-sm",
  medium: "shadow-md",
  large: "shadow-lg",
};

const Button: React.FC<ButtonProps> = ({
  label,
  classNames = "",
  full = false,
  impact = "none",
  size = "medium",
  shape = "rounded",
  tone = "primary",
  shadow = "none",
  icon,
  iconPosition = "right",
  onClick,
}) => {
  const isIconOnly = !label && !!icon;
  const finalSize = isIconOnly ? "icon" : size;

  const mergedClasses = [
    baseClasses,
    impactClasses[tone][impact],
    sizeClasses[finalSize],
    shapeClasses[shape],
    shadowClasses[shadow],
    full ? "w-full" : "",
    typeof classNames === "string" ? classNames : classNames.join(" "),
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={mergedClasses} onClick={onClick}>
      {icon && iconPosition === "left" && <span className="flex items-center">{icon}</span>}
      {label && <span>{label}</span>}
      {icon && iconPosition === "right" && <span className="flex items-center">{icon}</span>}
    </button>
  );
};

export default Button;
