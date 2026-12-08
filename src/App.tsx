import { useEffect, useState } from 'react';
import type { ProjectItem } from './data/portfolio';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Navbar } from './components/Navbar';
import { ScrollProgressCircle } from './components/ScrollProgressCircle';
import { Hero } from './components/Hero';
import { EditorialIntro } from './components/EditorialIntro';
import { SelectedWork } from './components/SelectedWork';
import { ProjectModal } from './components/ProjectModal';
import { Services } from './components/Services';
import { About } from './components/About';
import { Packages } from './components/Packages';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { NotFound } from './components/NotFound';

function isHomePath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html';
}

export function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isHomePath(pathname)) {
    return <NotFound onGoHome={handleGoHome} />;
  }

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePackageSelect = (packageName: string) => {
    setSelectedPackage(packageName);
    scrollToContact();
  };

  const handleServiceInquire = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToContact();
  };

  const handleProjectInquire = (projectTitle: string) => {
    setSelectedProject(projectTitle);
    setActiveProject(null);
    scrollToContact();
  };

  return (
    <div className="relative min-h-screen text-[#111111]">
      <BackgroundVideo />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <EditorialIntro />
        <SelectedWork onSelectProject={setActiveProject} />
        <Services onInquireService={handleServiceInquire} />
        <About />
        <Packages
          selectedPackage={selectedPackage}
          onSelectPackage={handlePackageSelect}
        />
        <FAQ />
        <Contact
          selectedPackage={selectedPackage}
          selectedProject={selectedProject}
          selectedService={selectedService}
          onClearPackage={() => setSelectedPackage(null)}
          onClearProject={() => setSelectedProject(null)}
        />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <ScrollProgressCircle />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectProject={setActiveProject}
        onInquireProject={handleProjectInquire}
      />
    </div>
  );
}

export default App;
