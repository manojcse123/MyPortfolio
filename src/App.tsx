import {
  Navbar,
  Hero,
  About,
  Skills,
  Projects,
  Education,
  Achievements,
  Contact,
  Footer,
} from './components';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto" />

        {/* About Section */}
        <About />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto" />

        {/* Skills Section */}
        <Skills />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto" />

        {/* Projects Section */}
        <Projects />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto" />

        {/* Education Section */}
        <Education />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto" />

        {/* Achievements Section */}
        <Achievements />

        {/* Section Divider */}
        <div className="section-divider max-w-4xl mx-auto" />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
