import ProjectPageClient from "@/components/ProjectPageClient";

const BASE = "https://abdulwahab-portfolio-aw.vercel.app";
const META = {
  "cdao-2027": {
    title: "CDAO–2027",
    description: "A digital artifact olympiad platform concept connecting real problems, customer understanding, mathematical models, software and measurable impact."
  },
  "velora": {
    title: "VELORA",
    description: "An immersive restaurant website concept focused on atmosphere, menu presentation and a refined responsive experience."
  },
  "summit-roofing": {
    title: "Summit Roofing",
    description: "A service-business website concept focused on clear service communication and a straightforward enquiry journey."
  },
  "aurel-estates": { title: "AUREL Estates", description: "An editorial real estate website concept." },
  "maison-elan": { title: "Maison Élan", description: "A fashion storefront website concept." },
  "nova-ai": { title: "NOVA AI", description: "An AI product and SaaS website concept." },
  "solea-resorts": { title: "SOLÉA Resorts", description: "A luxury hospitality website concept." },
  "vitalis-healthcare": { title: "VITALIS", description: "A healthcare website concept." },
  "apex-automotive": { title: "APEX Automotive", description: "An automotive showcase website concept." },
  "frame-studio": { title: "FRAME Studio", description: "A creative studio website concept." }
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = META[id];
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return {
    title: project.title + " — Project Case Study",
    description: project.description,
    alternates: { canonical: BASE + "/project/" + id },
    openGraph: {
      title: project.title + " — Abdul Wahab",
      description: project.description,
      url: BASE + "/project/" + id,
      type: "article"
    }
  };
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  return <ProjectPageClient id={id} />;
}
