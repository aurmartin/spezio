import type { ComponentProps } from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

export function FormScrollView(props: ComponentProps<typeof KeyboardAwareScrollView>) {
  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      alwaysBounceVertical={false}
      bottomOffset={16}
      keyboardShouldPersistTaps="handled"
      {...props}
    />
  );
}
