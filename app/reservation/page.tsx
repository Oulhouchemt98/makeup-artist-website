"use client";

import Link from "next/link";

export default function ReservationPage() {
  return (
    <main className="min-h-screen bg-[#f8f1ed] text-[#2f2430] px-4 sm:px-6 md:px-16 py-6 sm:py-8 md:py-10 pb-24">
      <div className="max-w-6xl mx-auto">
        {/* TOP BAR */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <Link
            href="/"
            className="text-sm sm:text-base hover:opacity-70 transition"
          >
            ← Retour à l’accueil
          </Link>

          <a
            href="https://wa.me/212697708549?text=Bonjour%20je%20souhaite%20réserver%20une%20séance%20de%20maquillage%20avec%20Glame%20by%20Zohra"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-green-500 px-4 py-2 text-white text-xs sm:text-sm"
          >
            WhatsApp
          </a>
        </div>

        {/* HEADER */}
        <div className="mb-8 sm:mb-10 text-center">
          <p className="uppercase tracking-[0.25em] text-[11px] sm:text-xs text-[#9c6b60] mb-3">
            Réservation
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold mb-4">
            Réservez votre mise en beauté
          </h1>
          <p className="text-[#5c4b56] max-w-2xl mx-auto leading-7 sm:leading-8 text-sm sm:text-base">
            Remplissez ce formulaire pour envoyer votre demande. Vous pouvez
            aussi réserver directement sur WhatsApp pour une réponse plus rapide.
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-start">
          {/* FORM */}
          <div className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-6 md:p-8 shadow-lg">
            <h2 className="text-xl sm:text-2xl font-semibold mb-5 sm:mb-6">
              Formulaire de réservation
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const nom = (document.getElementById("nom") as HTMLInputElement).value;
                const tel = (document.getElementById("tel") as HTMLInputElement).value;
                const email = (document.getElementById("email") as HTMLInputElement).value;
                const ville = (document.getElementById("ville") as HTMLInputElement).value;
                const evenement = (document.getElementById("evenement") as HTMLSelectElement).value;
                const service = (document.getElementById("service") as HTMLSelectElement).value;
                const date = (document.getElementById("date") as HTMLInputElement).value;
                const heure = (document.getElementById("heure") as HTMLInputElement).value;
                const adresse = (document.getElementById("adresse") as HTMLInputElement).value;
                const note = (document.getElementById("note") as HTMLTextAreaElement).value;

                const message = `
Bonjour Glame by Zohra 💄

Je souhaite réserver une séance de maquillage :

👤 Nom : ${nom}
📞 Téléphone : ${tel}
📧 Email : ${email}
📍 Ville : ${ville}
🎉 Type d’événement : ${evenement}
💄 Service : ${service}
📅 Date : ${date}
⏰ Heure : ${heure}
🏠 Adresse : ${adresse}

📝 Notes :
${note}
                `;

                window.open(
                  `https://wa.me/212697708549?text=${encodeURIComponent(message)}`,
                  "_blank"
                );
              }}
              className="space-y-4 sm:space-y-5"
            >
              <div>
                <label className="block text-sm mb-2">Nom complet</label>
                <input
                  id="nom"
                  type="text"
                  placeholder="Votre nom"
                  className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Téléphone</label>
                <input
                  id="tel"
                  type="tel"
                  placeholder="+212..."
                  className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Votre email"
                  className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Ville</label>
                <input
                  id="ville"
                  type="text"
                  placeholder="Ex: Casablanca"
                  className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Type d’événement</label>
                <select
                  id="evenement"
                  className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                >
                  <option>Mariage</option>
                  <option>Invitée de mariage</option>
                  <option>Fiançailles</option>
                  <option>Henné</option>
                  <option>Soirée</option>
                  <option>Autre événement</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2">Service souhaité</label>
                <select
                  id="service"
                  className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                >
                  <option>Maquillage Mariée</option>
                  <option>Maquillage Invitée</option>
                  <option>Maquillage Soirée</option>
                  <option>Maquillage Glamour</option>
                  <option>Maquillage Naturel</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-2">Date</label>
                  <input
                    id="date"
                    type="date"
                    className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Heure</label>
                  <input
                    id="heure"
                    type="time"
                    className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">Adresse</label>
                <input
                  id="adresse"
                  type="text"
                  placeholder="Votre adresse"
                  className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Notes</label>
                <textarea
                  id="note"
                  rows={5}
                  placeholder="Ajoutez des détails sur votre demande"
                  className="w-full rounded-xl border border-[#e8d9d2] bg-white px-4 py-3.5 text-sm sm:text-base outline-none focus:border-[#9c6b60]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#2f2430] px-8 py-4 text-white text-sm sm:text-base font-medium hover:opacity-90 transition"
              >
                Envoyer ma demande
              </button>
            </form>
          </div>

          {/* SIDE INFO */}
          <div className="space-y-5 sm:space-y-6">
            <div className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-6 md:p-8 shadow-lg">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4">
                Réservation rapide sur WhatsApp
              </h2>
              <p className="text-[#5c4b56] leading-7 sm:leading-8 mb-6 text-sm sm:text-base">
                Pour une réponse plus rapide, vous pouvez aussi me contacter
                directement sur WhatsApp.
              </p>
              <a
                href="https://wa.me/212697708549?text=Bonjour%20je%20souhaite%20réserver%20une%20séance%20de%20maquillage%20avec%20Glame%20by%20Zohra"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full sm:w-auto text-center rounded-full bg-green-500 px-6 py-3 text-white text-sm sm:text-base"
              >
                Réserver sur WhatsApp
              </a>
            </div>

            <div className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-6 md:p-8 shadow-lg">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4">
                Comment ça marche ?
              </h2>
              <ul className="space-y-3 text-[#5c4b56] leading-7 text-sm sm:text-base">
                <li>1. Vous remplissez le formulaire</li>
                <li>2. WhatsApp s’ouvre avec votre demande</li>
                <li>3. Vous envoyez le message</li>
                <li>4. Je confirme la disponibilité</li>
                <li>5. Je me déplace chez vous le jour du rendez-vous</li>
              </ul>
            </div>

            <div className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-6 md:p-8 shadow-lg">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4">
                Informations
              </h2>
              <p className="text-[#5c4b56] leading-7 sm:leading-8 text-sm sm:text-base">
                Service à domicile au Maroc pour mariages, fiançailles, henné,
                soirées et autres occasions spéciales.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE STICKY BUTTON */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t border-[#eaded8] p-3 md:hidden">
        <a
          href="https://wa.me/212697708549?text=Bonjour%20je%20souhaite%20réserver%20une%20séance%20de%20maquillage%20avec%20Glame%20by%20Zohra"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded-full bg-[#2f2430] py-3 text-center text-white font-medium"
        >
          Réserver via WhatsApp
        </a>
      </div>
    </main>
  );
}