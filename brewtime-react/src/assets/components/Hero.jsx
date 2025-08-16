import React from 'react';
import coffeeImg from '../undraw_order-coffee_pw24.png';


export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-content fade-up">
        <div className="hero-text">
          <h1>Seu café perfeito, todos os dias ☕</h1>
          <p>Descubra cafeterias, aprenda novas receitas e torne seu ritual do café ainda mais especial com o BrewTime.</p>
          <a href="#downloads" className="btn-cta">Baixar Agora</a>
        </div>
        <div className="hero-image">
          <img src={coffeeImg} alt="Mockup do app BrewTime" />
        </div>
      </div>
    </section>
  )
}
 