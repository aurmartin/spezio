import { Pressable } from "@/components/pressable";
import { Text } from "@/components/text";
import type { Currency } from "@/lib/currency-codes";
import { useColors } from "@/lib/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

type CurrencyInputProps = {
  value: Currency;
  onPress: () => void;
};

function CurrencyInput(props: CurrencyInputProps) {
  const { value, onPress } = props;
  const { t } = useTranslation();
  const colors = useColors();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t("common.currency")}
      accessibilityValue={{ text: value }}
      style={{
        borderRadius: 8,
        paddingHorizontal: 16,
        backgroundColor: colors.surface,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        height: 55,
      }}
    >
      <Text>{t("common.currency")}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        <Text style={{ color: colors.secondaryLabel }}>{value}</Text>
        <Ionicons name="chevron-forward" size={18} color={colors.secondaryLabel} />
      </View>
    </Pressable>
  );
}

export { CurrencyInput, type CurrencyInputProps };
