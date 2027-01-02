import { createClient } from "@supabase/supabase-js";
import type { RequestHandler } from "express";
import { Env } from "./env.js";

const supabase = createClient(Env.SUPABASE_URL, Env.SUPABASE_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

export const requireUser: RequestHandler = async (req, res, next) => {
  const accessToken = req.headers.authorization?.match(/^Bearer (\S+)$/i)?.[1];

  if (!accessToken) {
    res.status(401).send("Unauthorized");
    return;
  }

  const { data, error } = await supabase.auth.getUser(accessToken);

  if (error) {
    res.status(401).send("Unauthorized");
    return;
  }

  res.locals.userId = data.user.id;
  next();
};

const ping = async () => {
  try {
    const { error } = await supabase.from("groups").select("id").limit(1);

    if (error) {
      console.error("Supabase keepalive failed:", error.message);
    } else {
      console.log("Supabase keepalive ok");
    }
  } catch (err) {
    console.error("Supabase keepalive failed:", err);
  }
};

// Supabase pauses free-tier projects after 7 days of inactivity.
export const keepSupabaseAwake = () => {
  void ping();
  setInterval(ping, Env.SUPABASE_KEEPALIVE_INTERVAL_MS);
};
