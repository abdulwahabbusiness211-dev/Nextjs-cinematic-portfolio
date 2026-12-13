import { Suspense } from "react";
import Cursor from "../../components/Cursor";
import Navbar from "../../components/Navbar";
import ProjectsPage from "../../views/projects";
import AWAssistant from "../../components/AWAssistant";

export const metadata = {
  title: "Projects — Abdul Wahab",
  description: "Ten selected website concepts and digital projects by Abdul Wahab across hospitality, construction, real estate, fashion, AI, healthcare, automotive, creative and education.",
  alternates: { canonical: "https://abdulwahab-portfolio-aw.vercel.app/projects" },
  openGraph: { title: "Projects — Abdul Wahab", description: "Selected digital projects and website concepts by Abdul Wahab, across hospitality, construction, real estate, fashion, AI, healthcare, automotive, creative and education.", url: "https://abdulwahab-portfolio-aw.vercel.app/projects" },
};

export default function Page() {
  return (
    <main>
      <div className="grain-overlay" />
      <Cursor />
      <Navbar />
      <div className="relative z-10">
        <Suspense fallback={<div className="min-h-screen bg-[#060606]" />}>
          <ProjectsPage />
        </Suspense>
        <AWAssistant />
      </div>
    </main>
  );
}
