import { View, Text, TextInput, KeyboardTypeOptions } from "react-native";

type Props = {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  error?: string;
  hint?: string;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
  optional?: boolean;
  secureTextEntry?: boolean;
  autoFocus?: boolean;
};

export default function FormInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  hint,
  keyboardType,
  multiline,
  optional,
  secureTextEntry,
  autoFocus,
}: Props) {
  return (
    <View className="mb-5">
      <Text className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">
        {label}
        {optional && (
          <Text className="text-gray-400 font-normal normal-case text-sm">
            {" "}
            (optional)
          </Text>
        )}
      </Text>
      <TextInput
        style={{
          borderWidth: 1.5,
          borderColor: error ? "#DC2626" : "#D1D5DB",
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: multiline ? 14 : 0,
          height: multiline ? undefined : 56,
          minHeight: multiline ? 100 : undefined,
          fontSize: 16,
          color: "#111827",
          backgroundColor: "#FFFFFF",
          textAlignVertical: multiline ? "top" : "center",
        }}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        multiline={multiline}
        secureTextEntry={secureTextEntry}
        autoFocus={autoFocus}
      />
      {error && (
        <Text className="text-red-500 text-sm mt-1 font-semibold">{error}</Text>
      )}
      {hint && !error && (
        <Text className="text-gray-400 text-sm mt-1">{hint}</Text>
      )}
    </View>
  );
}
