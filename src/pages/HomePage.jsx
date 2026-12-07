import React from 'react';

export default function HomePage() {
  return (
    <main className="home" id="main-content">
      <p className="eyebrow">ИДЕИ И ВОЗМОЖНОСТИ</p>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-art" aria-hidden="true">
          <span className="hero-number">01</span>
          <span className="hero-word">ИССЛЕДУЙТЕ</span>
        </div>
        <div className="hero-copy">
          <h1 id="hero-title">Технологии для<br />смелых решений</h1>
          <p className="description">Мы соединяем функциональность, выразительный визуальный<br className="desktop-break" /> язык и внимание к деталям.</p>
          <div className="hero-actions">
            <button type="button" className="details details-hero" disabled>Подробнее</button>
            <div className="swatches" aria-hidden="true">
              <div className="swatch"><span className="circle circle-yellow" /></div>
              <div className="swatch"><span className="circle circle-orange" /></div>
            </div>
          </div>
        </div>
      </section>
      <section className="features" aria-label="Принципы FRAME">
        <div className="feature"><span>01</span><strong>Идея</strong></div>
        <div className="feature"><span>02</span><strong>Подход</strong></div>
        <div className="feature"><span>03</span><strong>Результат</strong></div>
      </section>
    </main>
  );
}
