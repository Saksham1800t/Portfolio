import { Nav } from "@/components/Nav";
import { Billboard } from "@/components/Billboard";
import { ProjectRow } from "@/components/ProjectRow";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Marquee } from "@/components/Marquee";
import { SkillGrid } from "@/components/SkillGrid";
import { AchievementsEducation } from "@/components/AchievementsEducation";
import { Footer } from "@/components/Footer";
import { CursorSpotlight } from "@/components/CursorSpotlight";

export default function Home() {
  return (
    <>
      <CursorSpotlight />
      <Nav />
      <main>
        <Billboard />
        <ProjectRow />
        <ExperienceTimeline />
        <Marquee />
        <SkillGrid />
        <AchievementsEducation />
        <Footer />
      </main>
    </>
  );
}
