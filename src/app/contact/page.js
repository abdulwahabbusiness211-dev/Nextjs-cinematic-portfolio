import PageShell from "@/components/PageShell";
import ContactPage from "@/views/contact";

export const metadata = {
  title: "Contact Abdul Wahab",
  description: "Contact Abdul Wahab about web projects, digital experiences and creative technology.",
  alternates: { canonical: "https://abdulwahab-portfolio-aw.vercel.app/contact" },
  openGraph: { title: "Contact Abdul Wahab", description: "Contact Abdul Wahab about web projects, digital experiences and creative technology.", url: "https://abdulwahab-portfolio-aw.vercel.app/contact" },
};

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
    </PageShell>
  );
}
