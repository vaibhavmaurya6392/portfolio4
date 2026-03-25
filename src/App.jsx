import Mascot from "./mascot/Mascot";
import Header from "./components/Header";

import Hero from "./pages/Hero/Hero";
import About from "./pages/About/About";
import ProfileDetails from "./pages/ProfileDetails/ProfileDetails";
import Project from "./pages/Project/Project";
import Achievements from "./pages/Achievements/Achievements";
import Services from "./pages/Services/Services";
import Contact from "./pages/Contact/Contact";
import Footer from "./pages/Footer/Footer";

function App() {
  return (
    <>
      <Mascot />
      <Header />
      <Hero />
      <About />
      <ProfileDetails />
      <Project />
      <Achievements />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
