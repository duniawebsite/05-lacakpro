import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import DemoPage from './pages/DemoPage';
import FiturPage from './pages/FiturPage';
import DeveloperPage from './pages/DeveloperPage';
import HargaPage from './pages/HargaPage';
import TentangPage from './pages/TentangPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="demo" element={<DemoPage />} />
            <Route path="fitur" element={<FiturPage />} />
            <Route path="developer" element={<DeveloperPage />} />
            <Route path="api" element={<DeveloperPage />} />
            <Route path="harga" element={<HargaPage />} />
            <Route path="tentang" element={<TentangPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
