import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "../../../../lib/supabase/server";

const AssistantRequestSchema = z.object({
  question: z.string().trim().min(2).max(600),
  slug: z.string().trim().max(80).optional().default("flagship"),
});

/**
 * POST /api/ai/assistant
 * Grounded VIRA Portfolio Assistant: answers visitor & recruiter questions
 * strictly from verified Supabase portfolio data (or Gemini if GEMINI_API_KEY is set).
 */
export async function POST(request) {
  let body;
  try {
    body = AssistantRequestSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Please enter a valid question.", details: err.errors }, { status: 400 });
  }

  const supabase = await createClient();
  const isFlagship = !body.slug || body.slug === "flagship";

  let context = {
    owner: "Samuel Adjetey Mensah",
    headline: "Verified Identity of Craft & Achievement",
    projects: [],
    experiences: [],
    credentials: [],
  };

  if (isFlagship) {
    const [profRes, projRes, expRes, credRes] = await Promise.all([
      supabase.from("portfolio_profile").select("*").eq("id", "flagship").maybeSingle(),
      supabase.from("portfolio_projects").select("title, category, year, summary, metric").eq("published", true),
      supabase.from("portfolio_experiences").select("role, organisation, period, summary").eq("published", true),
      supabase.from("verified_credentials").select("title, issuer_name, issued_year, credential_hash").eq("portfolio_slug", "flagship").eq("status", "verified"),
    ]);
    if (profRes.data) {
      context.owner = profRes.data.owner_name;
      context.headline = profRes.data.headline;
    }
    context.projects = projRes.data || [];
    context.experiences = expRes.data || [];
    context.credentials = credRes.data || [];
  } else {
    const [portRes, credRes] = await Promise.all([
      supabase.from("tenant_portfolios").select("*").eq("slug", body.slug).eq("published", true).maybeSingle(),
      supabase.from("verified_credentials").select("title, issuer_name, issued_year, credential_hash").eq("portfolio_slug", body.slug).eq("status", "verified"),
    ]);
    if (portRes.data) {
      context.owner = portRes.data.display_name;
      context.headline = portRes.data.headline;
      context.projects = Array.isArray(portRes.data.projects) ? portRes.data.projects : [];
    }
    context.credentials = credRes.data || [];
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const prompt = `You are the VIRA Portfolio Assistant for ${context.owner} (${context.headline}). Answer concisely using ONLY this verified JSON data:\n${JSON.stringify(context)}\n\nQuestion: ${body.question}`;
      const gemRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        },
      );
      const gemJson = await gemRes.json();
      const text = gemJson?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        return NextResponse.json({ answer: text, source: "gemini" });
      }
    } catch {
      // Fall back to deterministic grounded answer below
    }
  }

  // Deterministic grounded response from verified Supabase records
  const q = body.question.toLowerCase();
  let answer = "";

  if (q.includes("credential") || q.includes("verify") || q.includes("cert")) {
    answer =
      context.credentials.length > 0
        ? `${context.owner} has ${context.credentials.length} verified credentials on the VIRA Trust Ledger: ${context.credentials.map((c) => `${c.title} (${c.issuer_name}, ${c.issued_year} · ${c.credential_hash})`).join("; ")}.`
        : `${context.owner}'s verified credentials can be inspected on the /verify Trust Ledger.`;
  } else if (q.includes("experience") || q.includes("work") || q.includes("role") || q.includes("career")) {
    answer =
      context.experiences.length > 0
        ? `Career ledger for ${context.owner}: ${context.experiences.map((e) => `${e.role} at ${e.organisation} (${e.period})`).join(" · ")}.`
        : `${context.owner} — ${context.headline}.`;
  } else if (q.includes("hire") || q.includes("contact") || q.includes("commission")) {
    answer = `You can commission or hire ${context.owner} directly using the "Explore Credentials / Hire Me →" button in the hero or the Services & Advisory cards on this page.`;
  } else {
    const projSummary =
      context.projects.length > 0
        ? `Featured verified work includes ${context.projects.map((p) => `${p.title} (${p.metric || p.year})`).join(", ")}.`
        : "";
    answer = `${context.owner} (${context.headline}). ${projSummary} Ask about verified credentials, experience timeline, or hiring.`;
  }

  return NextResponse.json({ answer, source: "grounded-ledger" });
}
