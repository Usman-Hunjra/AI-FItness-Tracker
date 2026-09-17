import React from "react";
import {
  Pressable,
  PressableProps,
  Text as RNText,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from "react-native";

interface ButtonProps extends PressableProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "icon";
  variant?: "primary" | "secondary" | "ghost" | "destructive" | "outline";
}

const VARIANT_STYLES: Record<
  NonNullable<ButtonProps["variant"]>,
  { style: ViewStyle; textColor: string }
> = {
  primary: {
    style: { backgroundColor: "#D63A63", borderWidth: 0 },
    textColor: "#F5F5F6",
  },
  secondary: {
    style: { backgroundColor: "#1D1D21", borderWidth: 0 },
    textColor: "#F5F5F6",
  },
  ghost: {
    style: {
      backgroundColor: "transparent",
      borderWidth: 1.5,
      borderColor: "#2A2A2F",
    },
    textColor: "#F5F5F6",
  },
  destructive: {
    style: { backgroundColor: "#DC2626", borderWidth: 0 },
    textColor: "#F5F5F6",
  },
  outline: {
    style: {
      backgroundColor: "transparent",
      borderWidth: 1.5,
      borderColor: "#3A3A40",
    },
    textColor: "#F5F5F6",
  },
};

const SIZE_CLASS: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2",
  md: "px-6 py-3",
  lg: "px-8 py-4",
  icon: "p-2.5",
};

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  size,
  variant,
  style,
  disabled,
  ...props
}) => {
  const resolvedVariant = variant ?? "primary";
  const { style: variantStyle, textColor } = VARIANT_STYLES[resolvedVariant];
  const sizeClass = SIZE_CLASS[size ?? "md"];

  const styledChildren = React.Children.map(children, (child) => {
    if (React.isValidElement(child) && child.type === RNText) {
      const childProps = child.props as { style?: object };
      return React.cloneElement(
        child as React.ReactElement<{ style?: object }>,
        {
          style: StyleSheet.flatten([
            { color: textColor },
            childProps.style ?? {},
          ]),
        },
      );
    }
    return child;
  });

  const resolvedExternalStyle = (
    typeof style === "function" ? undefined : style
  ) as StyleProp<ViewStyle>;

  return (
    <Pressable
      disabled={disabled}
      className={`rounded-xl items-center justify-center flex-row ${sizeClass} ${
        disabled ? "opacity-40" : "active:opacity-80"
      } ${className ?? ""}`}
      style={[variantStyle, resolvedExternalStyle]}
      {...props}
    >
      {styledChildren}
    </Pressable>
  );
};
