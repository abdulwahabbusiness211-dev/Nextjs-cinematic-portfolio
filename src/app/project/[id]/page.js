import Link from "next/link";
import { notFound } from "next/navigation";

const BASE = "https://abdulwahab-portfolio-aw.vercel.app";

const PROJECTS = {
  "cdao-2027": {
    title: "CDAO–2027",
    category: "Digital innovation initiative",
    status: "Initiative / platform concept",
    summary: "A digital artifact olympiad concept built around moving from real problems to useful, testable digital artifacts.",
    objective: "Create a structured path that connects problem discovery, customer understanding, mathematical models, algorithms, software and measurable real-world value.",
    contribution: "Concept development, platform direction and website implementation.",
    approach: [
      ["01", "Start with a real problem", "Frame a challenge around a genuine need rather than beginning with technology for its own sake."],
      ["02", "Understand the customer", "Make the intended user and their context part of the problem definition."],
      ["03", "Model before building", "Use mathematical and computational thinking to make the proposed solution more explicit."],
      ["04", "Build and test an artifact", "Translate the model into software and evaluate it against the original need."],
      ["05", "Measure the value", "Connect the finished artifact to a clear explanation of its intended impact."]
    ],
    stack: ["Next.js", "React", "Product thinking", "Responsive UI", "Vercel"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=88",
    href: "https://cdao-2027.vercel.app",
    linkLabel: "Explore the platform"
  },
  "velora": {
    title: "VELORA",
    category: "Hospitality · Website",
    status: "Live website concept",
    summary: "An immersive restaurant website concept built around atmosphere, editorial food imagery and a considered browsing experience.",
    objective: "Give a hospitality brand a distinctive digital presence with a clear visual hierarchy and an easy-to-follow path through its story and menu.",
    contribution: "Visual direction, interface design and website implementation.",
    approach: [
      ["01", "Establish the atmosphere", "Use a restrained luxury direction with warm imagery, dark surfaces and confident typography."],
      ["02", "Shape the content journey", "Organise the experience so the restaurant identity and menu content are easy to discover."],
      ["03", "Build the interface", "Implement the responsive website and its motion-led interactions."],
      ["04", "Refine the details", "Review spacing, image treatment, navigation and small-screen behaviour."]
    ],
    stack: ["Next.js", "React", "GSAP", "Responsive UI", "Vercel"],
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=88",
    href: "https://velora-restaurant-3nin6njd4-abdulwahabbusiness211-3898.vercel.app",
    linkLabel: "View the live concept"
  },
  "summit-roofing": {
    title: "Summit Roofing",
    category: "Construction · Website",
    status: "Live website concept",
    summary: "A service-business website concept focused on clear service communication, project imagery and a straightforward enquiry journey.",
    objective: "Make the service offering understandable and help a visitor move from learning about the business to making an enquiry.",
    contribution: "Website concept direction, page structure and implementation.",
    approach: [
      ["01", "Prioritise clarity", "Put service information and the next step ahead of decorative complexity."],
      ["02", "Use relevant visual context", "Give project and trade imagery a clear role in explaining the service."],
      ["03", "Create an enquiry path", "Keep calls to action easy to identify and navigate."],
      ["04", "Design for different screens", "Maintain readable content and usable navigation across viewport sizes."]
    ],
    stack: ["Web development", "Responsive design", "Business-focused UX", "Vercel"],
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=88",
    href: "https://summit-roofing.vercel.app",
    linkLabel: "View the live concept"
  },
  "aurel-estates": { title: "AUREL Estates", category: "Real estate · Website", status: "Website concept", summary: "An editorial property discovery concept with listing exploration and enquiry interactions.", objective: "Present property information in a structured, image-led experience.", contribution: "Concept and website interface implementation.", stack: ["Web design", "Responsive UI"], image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=88", href: "https://aurel-estates-abdulwahabbusiness211-3898.vercel.app", linkLabel: "Open concept" },
  "maison-elan": { title: "Maison Élan", category: "Fashion · Website", status: "Website concept", summary: "A fashion storefront concept with editorial styling and product-led presentation.", objective: "Explore a premium storefront structure with a strong visual identity.", contribution: "Concept and interface design.", stack: ["E-commerce UI", "Visual design"], image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=88", href: "https://maison-elan-abdulwahabbusiness211-3898.vercel.app", linkLabel: "Open concept" },
  "nova-ai": { title: "NOVA AI", category: "AI product · Website", status: "Website concept", summary: "A SaaS-style AI product concept exploring feature storytelling and a conversion-focused structure.", objective: "Explain a digital product through a clear, product-led landing page.", contribution: "Concept and interface implementation.", stack: ["SaaS UI", "Product storytelling"], image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1800&q=88", href: "https://nova-ai-abdulwahabbusiness211-3898.vercel.app", linkLabel: "Open concept" },
  "solea-resorts": { title: "SOLÉA Resorts", category: "Hospitality · Website", status: "Website concept", summary: "A luxury hospitality concept designed around destination imagery and stay discovery.", objective: "Create an atmospheric starting point for discovering a destination and its stay experience.", contribution: "Concept and website interface.", stack: ["Hospitality UI", "Visual storytelling"], image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1800&q=88", href: "https://solea-resorts-abdulwahabbusiness211-3898.vercel.app", linkLabel: "Open concept" },
  "vitalis-healthcare": { title: "VITALIS", category: "Healthcare · Website", status: "Website concept", summary: "A healthcare website concept emphasising clarity, accessible information and trust.", objective: "Explore a calm and readable information architecture for a healthcare-facing website.", contribution: "Concept and responsive interface design.", stack: ["Healthcare UI", "Responsive design"], image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1800&q=88", href: "https://vitalis-healthcare.vercel.app", linkLabel: "Open concept" },
  "apex-automotive": { title: "APEX Automotive", category: "Automotive · Website", status: "Website concept", summary: "A premium vehicle showcase concept with product-focused visual storytelling.", objective: "Present vehicles through a strong visual hierarchy and focused product details.", contribution: "Concept and visual interface design.", stack: ["Automotive UI", "Visual storytelling"], image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=88", href: "https://apex-automotive-abdulwahabbusiness211-3898.vercel.app", linkLabel: "Open concept" },
  "frame-studio": { title: "FRAME Studio", category: "Creative studio · Website", status: "Website concept", summary: "A creative agency website concept focused on visual identity and service presentation.", objective: "Explore a portfolio-led structure that makes creative services easy to understand.", contribution: "Concept and website interface design.", stack: ["Agency website", "Brand presentation"], image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=88", href: "https://frame-studio-abdulwahabbusiness211-3898.vercel.app", linkLabel: "Open concept" }
};

export function generateStaticParams() {
  return Object.keys(PROJECTS).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = PROJECTS[id];
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return {
    title: project.title + " — Project Notes",
    description: project.summary,
    alternates: { canonical: BASE + "/project/" + id },
    openGraph: { title: project.title + " — Abdul Wahab", description: project.summary, images: [project.image] }
  };
}

export default async function ProjectCaseStudy({ params }) {
  const { id } = await params;
  const project = PROJECTS[id];
  if (!project) notFound();

  const approach = project.approach || [
    ["01", "Define the direction", project.objective],
    ["02", "Shape the experience", "Translate the concept into a clear page structure and visual system."],
    ["03", "Build and refine", "Implement the interface and review its responsive presentation."]
  ];

  return (
    <main className="min-h-screen bg-[#080808] text-[#f2eee7]">
      <div className="pointer-events-none fixed inset-0 opacity-[0.035]" style={{backgroundImage:"url(data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E)"}} />
      <header className="relative z-10 flex items-center justify-between px-6 py-7 md:px-16">
        <Link href="/" className="text-xl font-black tracking-[-.08em]">AW<span className="text-[#ff6b1a]">.</span></Link>
        <Link href="/projects" className="text-[10px] uppercase tracking-[.25em] text-white/55 transition-colors hover:text-[#ff6b1a]">← Project archive</Link>
      </header>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-16 md:px-16 md:pt-24">
        <p className="editorial-meta text-[9px] text-[#ff6b1a]">{project.category}</p>
        <div className="mt-7 grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[.22em] text-white/35">{project.status}</p>
            <h1 className="editorial-display mt-5 text-[clamp(3.7rem,10vw,9rem)] leading-[.86]">{project.title}</h1>
            <p className="mt-8 max-w-2xl text-base leading-[1.8] text-white/55">{project.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#ff6b1a] px-6 py-4 text-[10px] font-bold uppercase tracking-[.18em] text-black transition-colors hover:bg-[#f2eee7]">{project.linkLabel} ↗</a>
              <Link href="/contact" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 text-[10px] font-semibold uppercase tracking-[.18em] text-white/75 transition-colors hover:border-[#ff6b1a] hover:text-[#ff6b1a]">Discuss a project</Link>
            </div>
          </div>
          <div className="overflow-hidden border border-white/10 bg-[#121212]">
            <img src={project.image} alt={project.title + " visual reference"} className="aspect-[5/4] w-full object-cover" />
            <p className="px-4 py-3 text-[9px] uppercase tracking-[.18em] text-white/35">Visual direction reference · not a product screenshot</p>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/10 bg-[#101010]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3 md:px-16">
          <div><p className="editorial-meta text-[9px] text-[#ff6b1a]">01 / Objective</p><h2 className="editorial-display mt-4 text-3xl">The intent</h2><p className="mt-4 text-sm leading-[1.8] text-white/50">{project.objective}</p></div>
          <div><p className="editorial-meta text-[9px] text-[#ff6b1a]">02 / Contribution</p><h2 className="editorial-display mt-4 text-3xl">My part</h2><p className="mt-4 text-sm leading-[1.8] text-white/50">{project.contribution}</p></div>
          <div><p className="editorial-meta text-[9px] text-[#ff6b1a]">03 / Technology</p><h2 className="editorial-display mt-4 text-3xl">Tools & methods</h2><div className="mt-5 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="border border-white/10 px-3 py-2 text-[9px] uppercase tracking-[.12em] text-white/55">{item}</span>)}</div></div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-16 md:py-28">
        <div className="mb-12 max-w-xl"><p className="editorial-meta text-[9px] text-[#ff6b1a]">Process / Notes</p><h2 className="editorial-display mt-5 text-5xl md:text-7xl">How the idea<br/><span className="text-white/35">takes shape.</span></h2></div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {approach.map(([number,title,description]) => <article key={number} className="grid gap-4 py-7 md:grid-cols-[90px_1fr_1.2fr] md:items-start"><span className="editorial-meta text-[10px] text-[#ff6b1a]">{number}</span><h3 className="text-xl text-white">{title}</h3><p className="max-w-xl text-sm leading-[1.8] text-white/45">{description}</p></article>)}
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-8 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
          <div><p className="editorial-meta text-[9px] text-[#ff6b1a]">Continue exploring</p><h2 className="editorial-display mt-3 text-4xl">More work, more ideas.</h2></div>
          <Link href="/projects" className="inline-flex items-center gap-3 border-b border-[#ff6b1a] pb-2 text-[10px] uppercase tracking-[.2em] text-white/75 hover:text-[#ff6b1a]">Back to archive ↗</Link>
        </div>
      </section>
      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-[9px] uppercase tracking-[.2em] text-white/25 md:px-16">Abdul Wahab · Obsidian Portfolio</footer>
    </main>
  );
}
