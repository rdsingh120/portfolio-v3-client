import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import Navbar from "./components/navbar/Navbar";
import ArticlesPage from "./pages/ArticlesPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import { useGlobalContext } from "./context/context";
import Footer from "./components/footer/Footer";

const App = () => {
  const { isDarkTheme } = useGlobalContext();
  return (
    <div
      className={`${
        isDarkTheme ? "bg-[#18181b] border-x border-gray-800" : "bg-white border-x border-gray-200"
      } max-w-[1300px] mx-auto `}
    >
      <Navbar />
      <Routes>
        <Route path="*" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </div>
  );
};
export default App;
