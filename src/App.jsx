import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import SyntheticPage from './pages/SyntheticPage';
import NaturalPage from './pages/NaturalPage';
import SpecialPage from './pages/SpecialPage';
import ProductSection from './components/ProductSection';
import FinalSection from './components/FinalSection';
import products2 from './data/products';
import products3 from './data/products3';
import products4 from './data/products4';
import './index.css';

const containerStyle = 'w-full max-w-[420px] bg-page-white rounded-2xl px-4 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.3),0_4px_16px_rgba(0,0,0,0.15)]';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col items-center pb-10 bg-page-dark">
        {/* Header / Logo */}
        <header className="w-full px-6 py-4">
          <span
            className="
              inline-block text-xl font-extrabold tracking-wide
              bg-gradient-to-br from-[#b8e986] to-[#7ec850]
              bg-clip-text text-transparent
              px-3.5 py-1.5 rounded relative
            "
          >
            {/* Logo background */}
            <span className="absolute inset-0 bg-gradient-to-br from-[#e8f5d8] to-[#c8e6a0] rounded -z-10" />
            Limax Yarn
          </span>
        </header>

        {/* Container 1 — Navbar + Page content */}
        <main className={`${containerStyle} mt-2`}>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/synthetic" element={<SyntheticPage />} />
            <Route path="/natural" element={<NaturalPage />} />
            <Route path="/special" element={<SpecialPage />} />
          </Routes>
        </main>

        {/* Containers 2–5 — only on Home route, separated by dark gaps */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className={`${containerStyle} mt-5`}>
                  <ProductSection products={products2} />
                </div>

                <div className={`${containerStyle} mt-5`}>
                  <ProductSection products={products3} />
                </div>

                <div className={`${containerStyle} mt-5`}>
                  <ProductSection products={products4} />
                </div>

                {/* Container 5 — Спандекс + Картонные втулки + Footer */}
                <div className={`${containerStyle} mt-5`}>
                  <FinalSection />
                </div>
              </>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

