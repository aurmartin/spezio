/*
 * This file should not be modified; use `env.js` in the project root to add your client environment variables.
 * If you import `Env` from `@env`, this is the file that will be loaded.
 * You can only access the client environment variables here.
 * NOTE: We use js file so we can load the client env types
 */

import Constants from "expo-constants";
import { Platform } from "react-native";

const extra = Constants.expoConfig?.extra ?? {};

// 127.0.0.1 is the Android emulator itself: it reaches the host machine through 10.0.2.2.
const toEmulatorUrl = (/** @type {string} */ url) => url.replace("//127.0.0.1", "//10.0.2.2");

const isAndroidDev = Platform.OS === "android" && extra.APP_ENV === "development";

/**
 *  @type {typeof import('../env.js').ClientEnv}
 */
//@ts-ignore // Don't worry about TypeScript here; we know we're passing the correct environment variables to `extra` in `app.config.ts`.
export const Env = isAndroidDev
  ? { ...extra, SERVER_URL: toEmulatorUrl(extra.SERVER_URL), SUPABASE_URL: toEmulatorUrl(extra.SUPABASE_URL) }
  : extra;
