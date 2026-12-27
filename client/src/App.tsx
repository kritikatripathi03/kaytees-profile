import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { EducationPage } from './pages/EducationPage.tsx';
import { ExperiencePage } from './pages/ExperiencePage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import { ProjectsPage } from './pages/ProjectsPage.tsx';
import { SkillsPage } from './pages/SkillsPage.tsx';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Kritika Tripathi | Software Engineer',
  '/about': 'About | Kritika Tripathi',
  '/education': 'Education & Milestones | Kritika Tripathi',
  '/experience': 'Experience | Kritika Tripathi',
  '/projects': 'Projects | Kritika Tripathi',
  '/skills': 'Skills | Kritika Tripathi',
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = ROUTE_TITLES[pathname] ?? '404 Not Found | Kritika Tripathi';
  }, [pathname]);

  return null;
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <RouteEffects />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
