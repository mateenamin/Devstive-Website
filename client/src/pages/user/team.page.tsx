import Footer from "@/components/user/common/footer.component";

import TeamCultureSection from "@/components/user/team/teamCultureSection";
import TeamHeroSection from "@/components/user/team/TeamHeroSection";
import TeamGridSection from "@/components/user/team/TeamGridSection";
import LeadershipSection from "@/components/user/team/LeadershipSection";
import JoinUsSection from "@/components/user/team/JoinUsSection";

const TeamPage = () => {
  return (
    <main className="h-screen overflow-y-auto scroll-smooth scrollbar-hide">
      <TeamHeroSection />
      <LeadershipSection />
      <TeamGridSection />
      <TeamCultureSection />
      <JoinUsSection />
      <Footer />
    </main>
  );
};

export default TeamPage;
