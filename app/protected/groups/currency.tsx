import { FormScrollView } from "@/components/form-scroll-view";
import { Pressable } from "@/components/pressable";
import { Screen } from "@/components/screen";
import { Text } from "@/components/text";
import { TextInput } from "@/components/text-input";
import { CURRENCIES } from "@/lib/currency-codes";
import type { Currency } from "@/lib/currency-codes";
import { useColors } from "@/lib/theme";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import { FlatList, View } from "react-native";

const POPULAR_CURRENCIES: Currency[] = ["EUR", "USD", "GBP", "CHF", "CAD", "AUD", "JPY"];

const SORTED_CURRENCIES = [...new Set([...POPULAR_CURRENCIES, ...CURRENCIES])];

type CurrencyRowProps = {
  code: Currency;
  isSelected: boolean;
  onPress: () => void;
};

const CurrencyRow = ({ code, isSelected, onPress }: CurrencyRowProps) => {
  const colors = useColors();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={code}
      accessibilityState={{ selected: isSelected }}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        height: 55,
        paddingHorizontal: 16,
        backgroundColor: colors.surface,
      }}
    >
      <Text>{code}</Text>
      {isSelected ? <Ionicons name="checkmark" size={20} color={colors.accent} /> : null}
    </Pressable>
  );
};

export default function CurrencyScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { currency: selected } = useLocalSearchParams<{ currency?: string }>();
  const [query, setQuery] = React.useState("");

  const currencies = SORTED_CURRENCIES.filter((code) => code.includes(query.trim().toUpperCase()));

  return (
    <Screen>
      <Stack.Title>{t("currencyPicker.title")}</Stack.Title>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={t("currencyPicker.search")}
        accessibilityLabel={t("currencyPicker.search")}
        autoCapitalize="characters"
        autoCorrect={false}
      />
      <FlatList
        data={currencies}
        keyExtractor={(code) => code}
        renderItem={({ item }) => (
          <CurrencyRow
            code={item}
            isSelected={item === selected}
            onPress={() => router.dismissTo({ pathname: "/protected/groups/new", params: { currency: item } })}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 1 }} />}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginVertical: 64 }}>{t("currencyPicker.empty")}</Text>
        }
        style={{ marginTop: 8, borderRadius: 8 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        renderScrollComponent={(props) => <FormScrollView {...props} />}
      />
    </Screen>
  );
}
