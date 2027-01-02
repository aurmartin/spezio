const required = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);

  return value;
};

export const Env = {
  SERVER_BIND_IP: required("SERVER_BIND_IP"),
  SERVER_BIND_PORT: Number(required("SERVER_BIND_PORT")),
  SUPABASE_URL: required("SUPABASE_URL"),
  SUPABASE_ANON_KEY: required("SUPABASE_ANON_KEY"),
  SUPABASE_KEEPALIVE_INTERVAL_MS: Number(process.env.SUPABASE_KEEPALIVE_INTERVAL_MS) || 24 * 60 * 60 * 1000,
  GOOGLE_GEN_AI_API_KEY: required("GOOGLE_GEN_AI_API_KEY"),
  IOS_INSTALL_URL: process.env.IOS_INSTALL_URL,
  ANDROID_INSTALL_URL: process.env.ANDROID_INSTALL_URL,
};
