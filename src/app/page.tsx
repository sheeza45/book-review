"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-black to-blue-950 text-white px-8 py-10">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-yellow-400 mb-3">
          Book Review Hub
        </h1>
        <p className="text-lg text-gray-300 italic">
          Dive into the world of books & stories
        </p>
        <p className="text-md text-yellow-500 mt-3 font-semibold">
          📚 Created by Sheeza Fatima 📚
        </p>
      </header>

      {/* Introduction */}
      <section className="mb-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4 text-yellow-400">
          Why Books Matter?
        </h2>
        <p className="text-gray-300 leading-relaxed">
          Books are more than just pages with words — they are worlds full of
          imagination, knowledge, and wisdom. Reading books helps us grow
          intellectually, improves focus, and allows us to explore experiences
          beyond our own. Welcome to the Book Review Hub, where we share the
          best reads and their insights.
        </p>
      </section>

      {/* Featured Books */}
      <section className="grid md:grid-cols-3 gap-10 mb-16">
        <div className="bg-blue-900/40 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold text-yellow-400 mb-3">
            Atomic Habits
          </h3>
          <p className="text-gray-300">
            James Clear’s bestseller shows how small habits can create big
            changes in life. A must-read for personal growth and productivity.
          </p>
        </div>

        <div className="bg-blue-900/40 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold text-yellow-400 mb-3">
            The Alchemist
          </h3>
          <p className="text-gray-300">
            Paulo Coelho’s masterpiece about following your dreams and listening
            to your heart. A magical journey of self-discovery.
          </p>
        </div>

        <div className="bg-blue-900/40 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold text-yellow-400 mb-3">
            Rich Dad Poor Dad
          </h3>
          <p className="text-gray-300">
            Robert Kiyosaki teaches financial literacy through contrasting
            lessons from two “dads.” Perfect for anyone wanting financial
            freedom.
          </p>
        </div>
      </section>

      {/* Importance of Reading */}
      <section className="bg-blue-900/40 p-6 rounded-xl shadow-lg mb-12">
        <h3 className="text-2xl font-bold mb-4 text-yellow-400">
          Why Reading is Important
        </h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-300">
          <li>Expands knowledge and vocabulary</li>
          <li>Improves focus and concentration</li>
          <li>Boosts creativity and imagination</li>
          <li>Reduces stress and improves mental health</li>
          <li>Provides endless entertainment</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-400 border-t border-gray-700 pt-6">
        <p>© 2025 Book Review Hub | Created by Sheeza Fatima</p>
      </footer>
    </div>
  );
}
