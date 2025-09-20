"use client";

import React from "react";

export default function Page() {
  return (
    <div id="top" className="bg-slate-50 text-slate-800 min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#top" className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white font-bold">
                Ν
              </span>
              <span className="font-semibold tracking-tight">Ναλοξόνη Ελλάδα</span>
            </a>
            <nav
              aria-label="Κύρια Πλοήγηση"
              className="hidden md:flex items-center gap-6 text-sm"
            >
              <a className="hover:text-blue-700" href="#about">Τι είναι</a>
              <a className="hover:text-blue-700" href="#access">Πρόσβαση</a>
              <a className="hover:text-blue-700" href="#training">Εκπαίδευση</a>
              <a className="hover:text-blue-700" href="#resources">Πόροι</a>
              <a className="hover:text-blue-700" href="#news">Νέα</a>
              <a className="hover:text-blue-700" href="#partners">Συνεργασίες</a>
              <a className="hover:text-blue-700" href="#contact">Επικοινωνία</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Η Ναλοξόνη σώζει ζωές
            </h1>
            <p className="mt-4 text-slate-700 max-w-prose">
              Ενημέρωση, πρόσβαση και εκπαίδευση για την ανταγωνιστική των
              οπιοειδών ουσία ναλοξόνη στην Ελλάδα. Μάθε πώς αναγνωρίζεις και
              αντιμετωπίζεις μια υπερδοσολογία με ασφάλεια.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#training"
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-white font-medium shadow hover:bg-blue-700"
              >
                Μάθε να το χρησιμοποιείς
              </a>
              <a
                href="#help"
                className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 border border-slate-300 font-medium hover:border-blue-400 hover:text-blue-700"
              >
                Άμεση βοήθεια
              </a>
              <a
                href="#resources"
                className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 border border-slate-300 font-medium hover:border-blue-400 hover:text-blue-700"
              >
                Εκπαιδευτικό Υλικό
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video rounded-2xl bg-white shadow ring-1 ring-slate-200 flex items-center justify-center">
              <div className="text-center px-6">
                <p className="font-semibold">Προεπισκόπηση Βίντεο</p>
                <p className="text-sm text-slate-600">
                  (Placeholder) Ενσωμάτωση οδηγού χορήγησης ναλοξόνης
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Τι είναι η Ναλοξόνη */}
      <section id="about" className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Τι είναι η Ναλοξόνη</h2>
          <p className="mt-4">
            Η ναλοξόνη είναι ανταγωνιστής οπιοειδών που αναστρέφει γρήγορα τις
            επιδράσεις μιας υπερδοσολογίας από οπιοειδή.
          </p>
        </div>
      </section>

      {/* Πρόσβαση στην Ελλάδα */}
      <section id="access" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Πρόσβαση στην Ελλάδα</h2>
          <p className="mt-4 text-slate-700">
            ΦΕΚ Β’ 3890/21.07.2025 – όροι χορήγησης, συνταγογράφησης, διάθεσης και
            εκπαίδευσης.
          </p>
        </div>
      </section>

      {/* Εκπαίδευση */}
      <section id="training" className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Εκπαίδευση</h2>
          <p className="mt-2 max-w-prose">
            Μάθε βήμα‑βήμα αναγνώριση υπερδοσολογίας, χορήγηση ναλοξόνης και
            φροντίδα μετά.
          </p>
        </div>
      </section>

      {/* Εργαλεία & Πόροι */}
      <section id="resources" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Εργαλεία & Πόροι</h2>
          <p className="mt-4">FAQ, εκτυπώσιμα, infographics, χάρτης σημείων.</p>
        </div>
      </section>

      {/* Νέα */}
      <section id="news" className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Νέα • Εκδηλώσεις • Εκστρατείες</h2>
        </div>
      </section>

      {/* Συνεργασίες */}
      <section id="partners" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Συνεργασίες</h2>
        </div>
      </section>

      {/* Επικοινωνία */}
      <section id="contact" className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Επικοινωνία</h2>
          <form className="mt-6 grid gap-4">
            <input
              type="text"
              placeholder="Ονοματεπώνυμο"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
            <textarea
              rows={4}
              placeholder="Μήνυμα"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            ></textarea>
            <button
              type="submit"
              className="inline-flex items-center rounded-xl bg-blue-600 px-4 py-2.5 text-white font-medium shadow hover:bg-blue-700"
            >
              Αποστολή
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-white border-t border-slate-200 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Καμπάνια Ναλοξόνης
      </footer>
    </div>
  );
}
