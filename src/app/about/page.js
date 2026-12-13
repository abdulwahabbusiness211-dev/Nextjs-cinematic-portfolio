import PageShell from "@/components/PageShell";
import AboutPage from "@/views/about";

export const dynamic = "force-dynamic";\n\nexport const metadata = {
  title: "About Abdul Wahab",
  description: "Abdul Wahab is a student and digital creator from Pakistan. Learn about his web development projects, creative technology interests and current skills.",
  alternates: { canonical: "https://abdulwahab-portfolio-aw.vercel.app/about" },
  openGraph: { title: "About Abdul Wahab", description: "A student and digital creator from Pakistan exploring web development and creative technology.", url: "https://abdulwahab-portfolio-aw.vercel.app/about" },
};

export default function Page() {
  return (
    <PageShell>
      <style>{`.bottom-blur { display: none !important; }`}</style>
      <AboutPage />
    </PageShell>
  );
}
