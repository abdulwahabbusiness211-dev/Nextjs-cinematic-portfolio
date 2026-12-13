import PageShell from "@/components/PageShell";
import AboutPage from "@/views/about";

export const metadata = {
  title: "About Abdul Wahab — Student & Digital Creator",
  description: "Abdul Wahab is a student and digital creator from Pakistan, learning through web development, creative technology and independent digital projects.",
  keywords: ["Abdul Wahab", "student developer", "digital creator", "web development", "Pakistan", "creative technology"],
  alternates: { canonical: "https://abdulwahab-portfolio-aw.vercel.app/about" },
  openGraph: {
    title: "About Abdul Wahab — Student & Digital Creator",
    description: "A student and digital creator from Pakistan exploring web development and creative technology.",
    url: "https://abdulwahab-portfolio-aw.vercel.app/about"
  }
};

export default function Page() {
  return (
    <PageShell>
      <style>{`.bottom-blur { display: none !important; }`}</style>
      <AboutPage />
    </PageShell>
  );
}
