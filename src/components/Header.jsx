import React from 'react';

export const navigation = [
  { path: '/', title: 'Главная' },
  { path: '/exposition', title: 'Экспозиция' },
  { path: '/events', title: 'События' },
  { path: '/media', title: 'Медиа' },
  { path: '/history', title: 'История' },
  { path: '/tickets', title: 'Билеты' },
];

export default function Header({ currentPage }) {
  return (
    <header className="header">
      <a className="brand" href="#/" aria-label="FRAME — главная">FRAME</a>
      <nav className="navigation" aria-label="Основное меню">
        {navigation.map(({ path, title }) => (
          <a
            key={path}
            href={`#${path}`}
            className={currentPage === path ? 'active' : ''}
            aria-current={currentPage === path ? 'page' : undefined}
          >
            {title}
          </a>
        ))}
      </nav>
      <button className="details details-header" type="button" disabled>Подробнее</button>
    </header>
  );
}
