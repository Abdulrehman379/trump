"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [section, setSection] = useState<"Home " | "About" | "Contact">("Home ")

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 via-teal-50 to-orange-50 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 via-teal-600 to-orange-600 shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-10 p-4 text-white font-semibold tracking-wide uppercase">
          {["Home ", "About", "Contact"].map((s) => (
            <button
              key={s}
              onClick={() => setSection(s as any)}
              className={`transition ${
                section === s
                  ? "underline decoration-yellow-300 text-yellow-300"
                  : "hover:text-gray-200"
              }`}
            >
              {s}
            </button>
          ))}
        </nav>
      </header>

      {/* Content */}
      <main className="flex-1 pt-28 px-6">
        {section === "Home " && (
          <section className="text-center max-w-2xl mx-auto">
            <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-600 via-teal-600 to-orange-600 bg-clip-text text-transparent">
              Welcome to Abdul Rehman's Website
            </h1>
            <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">
              Ye ek colorful aur stylish website hai jo Next.js 15 aur Tailwind CSS se banayi gayi hai.
            </p>
            <img
              src="/bhatti.jpg"
              alt="Home "
              className="mx-auto rounded-3xl shadow-2xl w-72 h-72 max-w-md border-8 border-green-300"
            />
          </section>
        )}

        {section === "About" && (
          <section className="max-w-2xl mx-auto bg-gradient-to-r from-green-100 to-teal-100 rounded-3xl shadow-xl p-8 border-l-8 border-green-600">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              About Abdul Rehman
            </h2>
            <p className="text-gray-800 text-lg leading-relaxed font-medium">
              Mera naam <span className="font-bold text-green-700">Abdul Rehman</span> hai.  
              Main modern aur responsive websites design karta hoon jo clean, colorful aur user-friendly hoti hain.  
              Har project mein mera focus simplicity aur creativity par hota hai.
            </p>
          </section>
        )}

        {section === "Contact" && (
          <section className="max-w-2xl mx-auto bg-gradient-to-r from-orange-100 to-teal-100 rounded-3xl shadow-xl p-8 border-l-8 border-orange-600">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-teal-600 bg-clip-text text-transparent">
              Contact Abdul Rehman
            </h2>
            <p className="text-gray-800 mb-4 text-lg font-medium">
              Rabta k liye email ya phone use karein:
            </p>
            <div className="space-y-3">
              <a
                href="mailto:abdulrehmanbhatti976@gmail.com"
                className="block text-green-700 font-semibold hover:underline"
              >
                📧 abdulrehmanbhatti976@gmail.com
              </a>
              <a
                href="tel:+923458229007"
                className="block text-green-700 font-semibold hover:underline"
              >
                📞 +92 345 8229007
              </a>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-600 via-teal-600 to-orange-600 text-white text-center text-sm p-4 tracking-wide">
        © {new Date().getFullYear()} Abdul Rehman. All rights reserved.
      </footer>
    </div>
  )
}

export default Page
