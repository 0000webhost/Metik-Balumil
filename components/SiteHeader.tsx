'use client';

import { useState } from 'react';
import Link from 'next/link';
import LanguageSelector from './LanguageSelector';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  function openContact() {
    window.dispatchEvent(new Event('jb-open-contact'));
  }

  return (
    <>
      <div className="topline">
        HECHO A MANO EN SAN ANDRÉS LARRÁINZAR, CHIAPAS <span>✦</span> ENVÍOS NACIONALES E INTERNACIONALES
      </div>
      <header className="site-header">
        <Link href="/" className="logo-lockup" aria-label="Jmetik Balamil, inicio" onClick={() => setOpen(false)}>
          <img src="/jmetik-icon.png" alt="Logotipo de Jmetik Balamil" />
        </Link>

        <nav id="site-navigation" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
          <Link href="/" onClick={() => setOpen(false)}>Inicio</Link>
          <Link href="/nosotras" onClick={() => setOpen(false)}>Nosotras</Link>
          <Link href="/coleccion" onClick={() => setOpen(false)}>Colección</Link>
        </nav>

        <div className="header-tools">
          <LanguageSelector />
          <button type="button" className="contact-trigger" onClick={openContact}>Contacto ↗</button>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="site-navigation"
        >
          {open ? '×' : '☰'}
        </button>
      </header>
    </>
  );
}
