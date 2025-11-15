import Page from "../components/Page";
import Skills from "../components/home/skills/Skills";
import Hero from "../components/home/hero/Hero";
import LatestProjects from "../components/home/latest-projects/LatestProjects";

const HomePage = () => {
  return (
    <Page styles={""}>
      <Hero />
      <LatestProjects/>
      <Skills />
    </Page>
  );
};
export default HomePage;
