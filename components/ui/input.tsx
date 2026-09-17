import React from "react";
import { TextInput, TextInputProps, View } from "react-native";

interface InputProps extends TextInputProps {
  className?: string;
  containerClassName?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: boolean;
  ref?: React.RefObject<TextInput>;
}

const Input = ({
  className = "",
  containerClassName = "",
  leftIcon,
  rightIcon,
  error,
  ref,
  ...props
}: InputProps) => {
  return (
    <View
      className={`flex-row items-center rounded-xl border-[1.5px] bg-charcoal-900 px-4 ${
        error ? "border-red-500" : "border-charcoal-700"
      } ${containerClassName}`}
    >
      {leftIcon ? <View className="mr-2">{leftIcon}</View> : null}

      <TextInput
        ref={ref}
        className={`flex-1 py-3.5 font-dmsans text-base text-charcoal-50 ${className}`}
        placeholderTextColor="#6B6B72"
        {...props}
      />

      {rightIcon ? <View className="ml-2">{rightIcon}</View> : null}
    </View>
  );
};

export default Input;
