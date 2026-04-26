import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import { routePaths } from './data/content';
import {
  AllBasmahs,
  Basmah1,
  Basmah2,
  Contact,
  Events,
  Home,
  Media,
  NotFound,
  Partners,
  Tickets,
} from './pages';

const App = () => {
  const location = useLocation();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));

    elements.forEach((element, index) => {
      element.classList.remove('in-view');
      element.style.setProperty('--reveal-delay', `${Math.min(index * 40, 220)}ms`);
    });

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('in-view'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: '0px 0px -8% 0px',
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path={routePaths.home} element={<Home />} />
          <Route path={routePaths.allBasmahs} element={<AllBasmahs />} />
          <Route path={routePaths.basmah1} element={<Basmah1 />} />
          <Route path={routePaths.basmah2} element={<Basmah2 />} />
          <Route path={routePaths.partners} element={<Partners />} />
          <Route path={routePaths.tickets} element={<Tickets />} />
          <Route path={routePaths.events} element={<Events />} />
          <Route path={routePaths.media} element={<Media />} />
          <Route path={routePaths.contact} element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
