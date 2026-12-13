import { createClient } from "@supabase/supabase-js";

const BASE = "https://abdulwahab-portfolio-aw.vercel.app";
const CASE_STUDY_IDS = ["cdao-2027", "velora", "summit-roofing", "aurel-estates", "maison-elan", "nova-ai", "solea-resorts", "vitalis-healthcare", "apex-automotive", "frame-studio"];

export default async function sitemap() {
  const staticPages = [
    { url: BASE,                       lastModified: new Date(), changeFrequency: "weekly",  priority: 1.0  },
    { url: `${BASE}/projects`,         lastModified: new Date(), changeFrequency: "weekly",  priority: 0.9  },
    { url: `${BASE}/about`,            lastModified: new Date(), changeFrequency: "monthly", priority: 0.8  },
    { url: `${BASE}/journey`,          lastModified: new Date(), changeFrequency: "monthly", priority: 0.7  },
    { url: `${BASE}/capabilities`,     lastModified: new Date(), changeFrequency: "monthly", priority: 0.7  },
    { url: `${BASE}/contact`,          lastModified: new Date(), changeFrequency: "yearly",  priority: 0.75 },
    ...CASE_STUDY_IDS.map((id) => ({ url: `${BASE}/project/${id}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.65 })),
  ];

  let projectPages = [];

  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    // ── Project pages ─────────────────────────────────────────────────
    const { data: projects } = await supabase
      .from("projects")
      .select("id, updated_at")
      .order("created_at", { ascending: false });

    if (projects) {
      projectPages = projects.map((p) => ({
        url: `${BASE}/project/${p.id}`,
        lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      }));
    }
  } catch {
    // DB unreachable — serve static pages only
  }

  return [...staticPages, ...projectPages];
}
