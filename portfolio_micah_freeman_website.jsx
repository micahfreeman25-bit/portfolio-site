import React, { useState } from "react";
import { motion } from "framer-motion";

// Single-file React component portfolio (Tailwind CSS required in project)
// Instructions:
// 1) Paste this file into a React project (Create React App, Vite, Next.js page, etc.).
// 2) Ensure Tailwind CSS is configured. The component uses Tailwind utility classes.
// 3) Replace placeholder images with your own: update the `artworks` array `image` fields.
// 4) Update contact email and links at the bottom.

const artworks = [
  {
    id: 1,
    title: "Echoes in Fabric",
    year: 2024,
    medium: "Acrylic, textile, and thread on canvas",
    dimensions: "24 x 36 in",
    description:
      "This piece weaves together hand-dyed fabrics and paint to explore the tension between permanence and decay. The layered textiles suggest fragments of memory stitched together, revealing how time reshapes the stories we tell ourselves.",
    image: "data:image/svg+xml;utf8,<?xml version='1.0' encoding='UTF-8'?>%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='32' fill='%23999'%3EPlaceholder%20Image%3C/text%3E%3C/svg%3E",
  },
  {
    id: 2,
    title: "Static Bloom",
    year: 2023,
    medium: "Digital collage and inkjet print",
    dimensions: "18 x 24 in",
    description:
      "\"Static Bloom\" reimagines natural growth through a digital lens. Using scanned textures and layered color distortion, the piece questions what 'organic' means in an age of digital simulation.",
    image: "data:image/svg+xml;utf8,<?xml version='1.0' encoding='UTF-8'?>%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='100%25' height='100%25' fill='%23eef2ff'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='32' fill='%23666'%3EPlaceholder%20Image%3C/text%3E%3C/svg%3E",
  },
  {
    id: 3,
    title: "Under Current",
    year: 2024,
    medium: "Mixed media on wood panel",
    dimensions: "30 x 30 in",
    description:
      "A rhythmic abstraction inspired by ocean waves and emotional undercurrents. Layers of transparent pigment and graphite lines move like water—restless, repetitive, and alive.",
    image: "data:image/svg+xml;utf8,<?xml version='1.0' encoding='UTF-8'?>%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='100%25' height='100%25' fill='%23fff7ed'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='32' fill='%23888'%3EPlaceholder%20Image%3C/text%3E%3C/svg%3E",
  },
];

export default function PortfolioWebsite() {
  const [selected, setSelected] = useState(null);
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur z-20 border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <a href="#home" className="text-xl font-semibold">Micah Freeman</a>
            <div className="text-xs text-gray-500">Artist | Mixed Media & Digital</div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm text-gray-700">
            <a href="#works" className="hover:underline">Works</a>
            <a href="#statement" className="hover:underline">Statement</a>
            <a href="#cv" className="hover:underline">CV</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>

          <button
            className="md:hidden px-3 py-2 border rounded"
            onClick={() => setNavOpen(!navOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        {navOpen && (
          <div className="md:hidden border-t">
            <div className="px-6 py-4 flex flex-col gap-3">
              <a href="#works" onClick={() => setNavOpen(false)}>Works</a>
              <a href="#statement" onClick={() => setNavOpen(false)}>Statement</a>
              <a href="#cv" onClick={() => setNavOpen(false)}>CV</a>
              <a href="#contact" onClick={() => setNavOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <section id="home" className="grid md:grid-cols-2 gap-8 items-center mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Art as material memory — texture, process, and reflection.
            </h1>
            <p className="mt-4 text-gray-700 max-w-xl">
              I create layered works that combine analog craft and digital processes to
              explore how time, touch, and technology reshape memory and identity.
            </p>

            <div className="mt-6 flex gap-3">
              <a href="#works" className="px-4 py-2 border rounded text-sm">View Work</a>
              <a href="#contact" className="px-4 py-2 bg-black text-white rounded text-sm">Contact</a>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden shadow">
            <img
              src={artworks[0].image}
              alt={artworks[0].title}
              className="w-full h-64 object-cover"
            />
          </div>
        </section>

        {/* Works Grid */}
        <section id="works" className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Selected Works</h2>
          <p className="text-gray-600 mb-6 max-w-3xl">
            A curated selection of work that represents my current practice — layering,
            texture, and the dialogue between physical and digital material.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {artworks.map((a) => (
              <motion.article
                key={a.id}
                className="border rounded-lg overflow-hidden bg-white"
                whileHover={{ scale: 1.02 }}
              >
                <button
                  onClick={() => setSelected(a)}
                  className="block text-left w-full"
                >
                  <img src={a.image} alt={a.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-semibold">{a.title}</h3>
                    <div className="text-xs text-gray-500">{a.year} • {a.medium}</div>
                    <p className="mt-2 text-sm text-gray-700 line-clamp-3">{a.description}</p>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Artist Statement */}
        <section id="statement" className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Artist Statement</h2>
          <div className="prose max-w-none text-gray-800">
            <p>
              My work investigates the intersection of materiality, memory, and transformation. Through layering,
              erasure, and repetition, I explore how textures and forms can express emotional states that language cannot.
            </p>
            <p>
              Each piece begins with instinctive mark-making and evolves through an intuitive process of building, scraping,
              and reconstructing. This method mirrors the way we construct our identities: through fragments, revisions, and
              contradictions. My goal is to create visual environments that feel both grounded and unstable, inviting viewers
              to find their own resonance within ambiguity.
            </p>
          </div>
        </section>

        {/* CV */}
        <section id="cv" className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Curriculum Vitae</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium">Education</h3>
              <ul className="mt-2 text-gray-700">
                <li>B.A. in Studio Art, [Your University Name], Expected 2025</li>
              </ul>

              <h3 className="font-medium mt-4">Selected Exhibitions</h3>
              <ul className="mt-2 text-gray-700">
                <li>Emerging Voices, Student Gallery Exhibition — [Your University], 2024</li>
                <li>Digital Crossings, Group Show — [Community Art Center], 2023</li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium">Awards & Experience</h3>
              <ul className="mt-2 text-gray-700">
                <li>Dean's Creative Achievement Award, [Your University], 2024</li>
                <li>Studio Assistant, [Local Artist or Gallery Name], 2023–Present</li>
                <li>Volunteer Art Educator, [Youth Art Program], 2022–2024</li>
              </ul>

              <h3 className="font-medium mt-4">Skills</h3>
              <p className="text-gray-700 mt-2">Mixed Media · Digital Collage · Adobe Creative Suite · Printmaking · Photography</p>
            </div>
          </div>

          <div className="mt-6">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                // Simple client-side download of a text CV (replace with real file in your project)
                const cvText = `Micah Freeman - CV\n\nEducation:\n- B.A. in Studio Art, [Your University Name], Expected 2025\n\nSelected Exhibitions:\n- Emerging Voices, Student Gallery Exhibition — [Your University], 2024\n- Digital Crossings, Group Show — [Community Art Center], 2023\n\nAwards:\n- Dean's Creative Achievement Award, [Your University], 2024\n\nExperience:\n- Studio Assistant, [Local Artist or Gallery Name], 2023–Present\n- Volunteer Art Educator, [Youth Art Program], 2022–2024\n`;
                const blob = new Blob([cvText], { type: "text/plain" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "Micah_Freeman_CV.txt";
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="inline-block px-4 py-2 border rounded"
            >
              Download CV (TXT)
            </a>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mb-24">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <p className="text-gray-700 mb-4">Interested in commissions, collaborations, or exhibitions? Reach out.</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="border rounded-lg p-6">
              <h3 className="font-medium">Email</h3>
              <p className="text-gray-700 mt-2">micahfreemanart@gmail.com</p>

              <h3 className="font-medium mt-4">Social</h3>
              <p className="text-gray-700 mt-2">Instagram: @micahfreeman.art</p>

              <h3 className="font-medium mt-4">Location</h3>
              <p className="text-gray-700 mt-2">Based in California — available for commissions and residencies.</p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target;
                const name = form.name.value;
                const email = form.email.value;
                const message = form.message.value;
                // For this draft, open the user's email client via mailto (replace with real API in production)
                const subject = encodeURIComponent(`Website inquiry from ${name}`);
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
                window.location.href = `mailto:micahfreemanart@gmail.com?subject=${subject}&body=${body}`;
              }}
              className="border p-6 rounded-lg"
            >
              <label className="block">
                <span className="text-sm text-gray-700">Name</span>
                <input name="name" required className="mt-1 block w-full rounded border px-3 py-2" />
              </label>

              <label className="block mt-3">
                <span className="text-sm text-gray-700">Email</span>
                <input type="email" name="email" required className="mt-1 block w-full rounded border px-3 py-2" />
              </label>

              <label className="block mt-3">
                <span className="text-sm text-gray-700">Message</span>
                <textarea name="message" rows={5} required className="mt-1 block w-full rounded border px-3 py-2" />
              </label>

              <div className="mt-4 flex gap-3">
                <button type="submit" className="px-4 py-2 bg-black text-white rounded">Send</button>
                <button
                  type="button"
                  onClick={() => {
                    // clear form — quick UX helper
                    const f = document.querySelector("form");
                    if (f) f.reset();
                  }}
                  className="px-4 py-2 border rounded"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </section>

        <footer className="py-12 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Micah Freeman — All rights reserved.
        </footer>
      </main>

      {/* Artwork modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-lg"
          >
            <div className="flex justify-between items-start p-4 border-b">
              <div>
                <h3 className="font-semibold text-lg">{selected.title}</h3>
                <div className="text-xs text-gray-500">{selected.year} • {selected.medium} • {selected.dimensions}</div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-gray-600 px-3 py-1"
              >
                ✕
              </button>
            </div>

            <div className="p-6 grid md:grid-cols-2 gap-6">
              <img src={selected.image} alt={selected.title} className="w-full h-96 object-cover rounded" />

              <div>
                <p className="text-gray-700">{selected.description}</p>
                <div className="mt-6">
                  <a href="#contact" onClick={() => setSelected(null)} className="underline">Get in touch about this work</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
