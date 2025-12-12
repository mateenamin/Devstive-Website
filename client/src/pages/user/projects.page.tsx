import Footer from "@/components/user/common/footer.component";

// import ProjectsCaseStudiesSection from "@/components/user/project/ProjectCaseStudiesSection";
import ProjectGridSection from "@/components/user/project/ProjectGridSection";
import ProjectsHeroSection from "@/components/user/project/ProjectsHeroSection";
import ProjectTestimonialsSection from "@/components/user/project/ProjectTestimonialsSection";
import TechnologiesUsedSection from "@/components/user/project/TechnologiesUsedSection";

const ProjectPage = () => {
  return (
    <main className=" overflow-y-auto  scroll-smooth scrollbar-hide">
      <ProjectsHeroSection />
      <ProjectGridSection />
      {/* <ProjectsCaseStudiesSection /> */}
      <TechnologiesUsedSection />
      <ProjectTestimonialsSection />
      <Footer />
    </main>
  );
};

export default ProjectPage;
