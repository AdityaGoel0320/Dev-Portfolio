import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Skills from "./pages/Skills";
import Resume from "./pages/Resume";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Admin from "./pages/Admin";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
      <div className="min-h-screen bg-[#f1f3f2] text-white selection:bg-indigo-500/30 cursor-none select-none">
      <CustomCursor />
      <Routes>
        
        {/* Parent Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/skills" element={<Skills/>} />
          <Route path="/resume" element={<Resume/>} />
          <Route path="/experience" element={<Experience/>} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/admin" element={<Admin/>} />
        </Route>

      </Routes>
      </div>
  );
}

export default App;