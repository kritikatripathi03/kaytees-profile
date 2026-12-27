import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { EducationPage } from './pages/EducationPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { StagePlaceholder } from './pages/StagePlaceholder.tsx';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route
              path="/experience"
              element={
                <StagePlaceholder
                  title="Experience"
                  stageLabel="Stage 6"
                  description="Timeline ordered strictly newest-first."
                />
              }
            />
            <Route
              path="/projects"
              element={
                <StagePlaceholder
                  title="Projects"
                  stageLabel="Stage 7"
                  description="Project cards framed inside pixel laptops."
                />
              }
            />
            <Route
              path="/skills"
              element={
                <StagePlaceholder
                  title="Skills"
                  stageLabel="Stage 8"
                  description="Grouped pixel inventory chips."
                />
              }
            />
            <Route
              path="*"
              element={
                <StagePlaceholder
                  title="404 Not Found"
                  stageLabel="Stage 11"
                  description="Retro pixel 404 page will be polished in Stage 11."
                />
              }
            />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
