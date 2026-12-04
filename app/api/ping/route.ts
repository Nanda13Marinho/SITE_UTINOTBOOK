import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

// Chamado 1x por dia pelo cron da Vercel (vercel.json) para o banco gratuito não ficar sem atividade. Só leitura.
export async function GET() {
  const supabase = await createClient();
  const results = await Promise.all([
    supabase.from("blog_posts").select("slug").limit(1),
    supabase.from("customer_reviews").select("rating").limit(1),
  ]);
  const ok = results.every((r) => !r.error);
  return Response.json({ ok }, { status: ok ? 200 : 500, headers: { "Cache-Control": "no-store" } });
}
