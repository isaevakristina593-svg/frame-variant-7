import React, { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import ContentPage, { pages } from './pages/ContentPage.jsx';

function getCurrentPage() {
  const path = window.location.hash.slice(1) || '/';
  return path === '/' || Object.hasOwn(pages, path) ? path : '/';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage);

  console.log("Рендер компонента App");

  // При изменении адреса в меню или кнопками браузера показываем новую страницу.
  useEffect(() => {
    const handleNavigation = () => {
      setCurrentPage(getCurrentPage());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleNavigation);
    return () => window.removeEventListener('hashchange', handleNavigation);
  }, []);

  const page = pages[currentPage];

  return (
    <div className="site">
      <Header currentPage={currentPage} />
      {currentPage === '/' ? <HomePage /> : <ContentPage {...page} />}
      <footer className="footer"></footer>
    </div>
  );
}


