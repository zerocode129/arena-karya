import { supabase } from "@/lib/supabase";

export const DEFAULT_POSTER = "/images/alea_ecta_est.png";

export const getPosterUrl = (poster: string | null | undefined): string => {
  if (!poster) return DEFAULT_POSTER;
  
  if (poster.startsWith("/") || poster.startsWith("http")) return poster;
  
  const { data } = supabase.storage.from("events").getPublicUrl(`posters/${poster}`);
  
  return data.publicUrl;
};