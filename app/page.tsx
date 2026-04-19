"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#f8f1ed] text-[#2f2430] pb-24">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-4 sm:px-6 md:px-16 py-4 md:py-6 relative">
        <h1 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wide">
          Glam by Zohra
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 text-sm">
          <a href="#services" className="hover:opacity-70">
            Services
          </a>
          <a href="#about" className="hover:opacity-70">
            À propos
          </a>
          <a href="#gallery" className="hover:opacity-70">
            Galerie
          </a>
          <a href="#testimonials" className="hover:opacity-70">
            Avis
          </a>
          <a href="#contact" className="hover:opacity-70">
            Contact
          </a>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">
          <Link
            href="/reservation"
            className="rounded-full bg-[#2f2430] px-4 py-2 text-white text-xs sm:text-sm"
          >
            Réserver
          </Link>

          {/* BURGER BUTTON */}
          <button
            className="md:hidden text-2xl leading-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Ouvrir le menu"
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg flex flex-col items-center py-6 gap-4 md:hidden z-50 rounded-b-[1.5rem]">
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              À propos
            </a>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>
              Galerie
            </a>
            <a href="#testimonials" onClick={() => setMenuOpen(false)}>
              Avis
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>

            <Link
              href="/reservation"
              className="mt-2 bg-[#2f2430] text-white px-6 py-3 rounded-full"
              onClick={() => setMenuOpen(false)}
            >
              Réserver
            </Link>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="grid md:grid-cols-2 items-center px-4 sm:px-6 md:px-16 py-8 sm:py-10 md:py-20 gap-8 md:gap-12">
        <div className="order-2 md:order-1 text-center md:text-left">
          <p className="uppercase tracking-[0.25em] text-[11px] sm:text-xs text-[#9c6b60] mb-3 sm:mb-4">
            Maquilleuse professionnelle au Maroc
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-7xl font-semibold leading-tight mb-4 sm:mb-6">
            Sublimez votre beauté pour chaque événement
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-[#5c4b56] mb-6 sm:mb-8 max-w-xl mx-auto md:mx-0 leading-7 sm:leading-8">
            Je me déplace à domicile pour offrir un maquillage élégant, raffiné
            et adapté à votre style, que ce soit pour un mariage, une soirée,
            des fiançailles ou une occasion spéciale.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/reservation"
              className="inline-block rounded-full bg-[#2f2430] px-6 sm:px-8 py-3 sm:py-4 text-white text-sm sm:text-base text-center"
            >
              Réserver maintenant
            </Link>

            <a
              href="#gallery"
              className="inline-block rounded-full border border-[#2f2430] px-6 sm:px-8 py-3 sm:py-4 text-[#2f2430] text-sm sm:text-base text-center"
            >
              Voir la galerie
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center">
          <div className="bg-white p-3 sm:p-4 rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl w-fit">
            <img
              src="/photo3.jpeg"
              alt="Maquillage Glam by Zohra"
              className="w-[240px] sm:w-[300px] md:w-[380px] rounded-[1.2rem] sm:rounded-[1.5rem] object-contain"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="px-4 sm:px-6 md:px-16 py-14 sm:py-16 md:py-20"
      >
        <div className="text-center mb-10 sm:mb-14">
          <p className="uppercase tracking-[0.25em] text-[11px] sm:text-xs text-[#9c6b60] mb-3">
            Services
          </p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
            Mes prestations
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          <div className="rounded-[1.5rem] sm:rounded-[2rem] bg-white p-6 sm:p-8 shadow-md hover:-translate-y-1 transition">
            <h4 className="text-xl sm:text-2xl font-semibold mb-3">
              Maquillage Mariée
            </h4>
            <p className="text-[#5c4b56] leading-7 text-sm sm:text-base">
              Un maquillage élégant, lumineux et longue tenue pour sublimer
              votre beauté le jour de votre mariage.
            </p>
          </div>

          <div className="rounded-[1.5rem] sm:rounded-[2rem] bg-white p-6 sm:p-8 shadow-md hover:-translate-y-1 transition">
            <h4 className="text-xl sm:text-2xl font-semibold mb-3">
              Maquillage Invitée
            </h4>
            <p className="text-[#5c4b56] leading-7 text-sm sm:text-base">
              Un look chic, féminin et harmonieux pour les mariages,
              fiançailles, soirées et événements spéciaux.
            </p>
          </div>

          <div className="rounded-[1.5rem] sm:rounded-[2rem] bg-white p-6 sm:p-8 shadow-md hover:-translate-y-1 transition">
            <h4 className="text-xl sm:text-2xl font-semibold mb-3">
              Maquillage Soirée
            </h4>
            <p className="text-[#5c4b56] leading-7 text-sm sm:text-base">
              Un maquillage glamour et raffiné pour briller avec élégance lors
              de vos occasions importantes.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ME */}
      <section className="px-4 sm:px-6 md:px-16 py-14 sm:py-16 md:py-20 bg-white">
        <div className="text-center mb-10 sm:mb-14">
          <p className="uppercase tracking-[0.25em] text-[11px] sm:text-xs text-[#9c6b60] mb-3">
            Pourquoi me choisir
          </p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
            Une expérience beauté à domicile
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="rounded-[1.4rem] sm:rounded-[1.8rem] bg-[#f8f1ed] p-5 sm:p-6 text-center">
            <h4 className="font-semibold mb-3">À domicile</h4>
            <p className="text-sm text-[#5c4b56] leading-7">
              Je me déplace directement chez vous pour plus de confort.
            </p>
          </div>

          <div className="rounded-[1.4rem] sm:rounded-[1.8rem] bg-[#f8f1ed] p-5 sm:p-6 text-center">
            <h4 className="font-semibold mb-3">Sur mesure</h4>
            <p className="text-sm text-[#5c4b56] leading-7">
              Chaque maquillage est adapté à votre visage et à votre événement.
            </p>
          </div>

          <div className="rounded-[1.4rem] sm:rounded-[1.8rem] bg-[#f8f1ed] p-5 sm:p-6 text-center">
            <h4 className="font-semibold mb-3">Tenue longue durée</h4>
            <p className="text-sm text-[#5c4b56] leading-7">
              Des produits professionnels pour un résultat élégant et durable.
            </p>
          </div>

          <div className="rounded-[1.4rem] sm:rounded-[1.8rem] bg-[#f8f1ed] p-5 sm:p-6 text-center">
            <h4 className="font-semibold mb-3">Service premium</h4>
            <p className="text-sm text-[#5c4b56] leading-7">
              Une expérience raffinée, rassurante et professionnelle.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="px-4 sm:px-6 md:px-16 py-14 sm:py-16 md:py-20 text-center"
      >
        <h3 className="text-3xl sm:text-4xl font-semibold mb-6">À propos</h3>
        <p className="max-w-2xl mx-auto text-[#5c4b56] leading-7 sm:leading-8 text-sm sm:text-base">
          Passionnée par le maquillage, je propose un service personnalisé pour
          sublimer chaque cliente selon son style et son événement. Je me
          déplace directement chez vous partout au Maroc pour vous offrir une
          expérience élégante et professionnelle.
        </p>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="px-4 sm:px-6 md:px-16 py-14 sm:py-16 md:py-20"
      >
        <div className="text-center mb-10 sm:mb-12">
          <p className="uppercase tracking-[0.25em] text-[11px] sm:text-xs text-[#9c6b60] mb-3">
            Galerie
          </p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">
            Quelques réalisations
          </h3>
          <p className="text-[#5c4b56] max-w-2xl mx-auto leading-7 sm:leading-8 text-sm sm:text-base">
            Découvrez quelques looks réalisés pour des mariages, soirées et
            événements spéciaux.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          <div className="group bg-white rounded-[1.5rem] sm:rounded-[2rem] p-3 shadow-md overflow-hidden">
            <img
              src="/photo2.jpeg"
              alt="Maquillage 1"
              className="w-full h-[360px] sm:h-[420px] md:h-[500px] rounded-[1.2rem] sm:rounded-[1.5rem] object-cover object-top transition duration-300 group-hover:scale-105"
            />
          </div>

          <div className="group bg-white rounded-[1.5rem] sm:rounded-[2rem] p-3 shadow-md overflow-hidden">
            <img
              src="/photo4.jpeg"
              alt="Maquillage 2"
              className="w-full h-[360px] sm:h-[420px] md:h-[500px] rounded-[1.2rem] sm:rounded-[1.5rem] object-cover object-top transition duration-300 group-hover:scale-105"
            />
          </div>

          <div className="group bg-white rounded-[1.5rem] sm:rounded-[2rem] p-3 shadow-md overflow-hidden sm:col-span-2 md:col-span-1">
            <img
              src="/photo5.jpeg"
              alt="Maquillage 3"
              className="w-full h-[360px] sm:h-[420px] md:h-[500px] rounded-[1.2rem] sm:rounded-[1.5rem] object-cover object-top transition duration-300 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        id="testimonials"
        className="px-4 sm:px-6 md:px-16 py-14 sm:py-16 md:py-20 bg-white"
      >
        <div className="text-center mb-10 sm:mb-14">
          <p className="uppercase tracking-[0.25em] text-[11px] sm:text-xs text-[#9c6b60] mb-3">
            Témoignages
          </p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
            Ce que disent mes clientes
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          <div className="rounded-[1.5rem] sm:rounded-[2rem] bg-[#f8f1ed] p-6 sm:p-8">
            <p className="text-[#5c4b56] leading-7 sm:leading-8 mb-4 text-sm sm:text-base">
              J’ai adoré mon maquillage. Le résultat était magnifique et a tenu
              toute la soirée. Très professionnelle et douce.
            </p>
            <p className="font-semibold">Sara</p>
          </div>

          <div className="rounded-[1.5rem] sm:rounded-[2rem] bg-[#f8f1ed] p-6 sm:p-8">
            <p className="text-[#5c4b56] leading-7 sm:leading-8 mb-4 text-sm sm:text-base">
              Une très belle expérience. Le maquillage était élégant, naturel
              et parfaitement adapté à mon événement.
            </p>
            <p className="font-semibold">Imane</p>
          </div>

          <div className="rounded-[1.5rem] sm:rounded-[2rem] bg-[#f8f1ed] p-6 sm:p-8">
            <p className="text-[#5c4b56] leading-7 sm:leading-8 mb-4 text-sm sm:text-base">
              Service au top, ponctuelle et très talentueuse. Je recommande
              vraiment Glam by Zohra pour les mariages et les soirées.
            </p>
            <p className="font-semibold">Salma</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 md:px-16 py-14 sm:py-16 md:py-20 text-center">
        <h3 className="text-3xl sm:text-4xl font-semibold mb-4">
          Réservez votre séance maintenant
        </h3>
        <Link
          href="/reservation"
          className="inline-block w-full sm:w-auto bg-[#2f2430] text-white px-8 py-4 rounded-full"
        >
          Prendre rendez-vous
        </Link>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="px-4 sm:px-6 md:px-16 py-10 sm:py-12 text-center text-[#6d5b65]"
      >
        <p className="font-semibold text-base sm:text-lg"> by Zohra</p>
        <p className="mt-2 text-sm sm:text-base">
          Maquilleuse à domicile au Maroc
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-4 sm:gap-6 text-sm sm:text-base">
          <a
            href="https://wa.me/212697708549"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2f2430] transition"
          >
            WhatsApp
          </a>

          <a
            href="https://www.instagram.com/glam_by_zohraa/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2f2430] transition"
          >
            Instagram
          </a>

          <a
            href="https://www.tiktok.com/@glam.zohra?_r=1&_t=ZS-95fhKXJ3Zvr"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2f2430] transition"
          >
            TikTok
          </a>

          <Link
            href="/reservation"
            className="hover:text-[#2f2430] transition"
          >
            Réservation
          </Link>
        </div>
      </footer>

      {/* MOBILE STICKY BOOK BUTTON */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t border-[#eaded8] p-3 md:hidden">
        <Link
          href="/reservation"
          className="block w-full rounded-full bg-[#2f2430] py-3 text-center text-white font-medium"
        >
          Réserver maintenant
        </Link>
      </div>

      {/* WHATSAPP FLOATING BUTTON */}
      <a
        href="https://wa.me/212697708549?text=Bonjour%20je%20souhaite%20réserver%20une%20séance%20de%20maquillage%20avec%20Glam%20by%20Zohra"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 rounded-full bg-green-500 px-4 sm:px-5 py-3 text-white shadow-lg hover:scale-105 transition text-sm sm:text-base"
      >
        WhatsApp
      </a>
    </main>
  );
}