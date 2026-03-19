"use client";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Subscribe Section */}
      <div className="py-16 text-center">
        <h3 className="text-2xl font-light text-gray-800 mb-6">Subscribe Form</h3>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center justify-center max-w-md mx-auto px-4"
        >
          <input
            type="email"
            placeholder="e.g., email@example.com"
            className="flex-1 border-b-2 border-gray-800 py-3 px-2 text-sm outline-none bg-transparent placeholder:text-gray-400 placeholder:italic"
          />
          <button
            type="submit"
            className="join-btn bg-black text-white px-6 py-3 text-sm font-medium transition-colors border border-black -ml-1 relative"
          >
            Join
          </button>
        </form>
      </div>

      {/* Bottom Footer */}
      <div className="pb-8 text-center">
        <a
          href="mailto:info@alrovitadiet.com"
          className="text-teal hover:underline text-sm"
        >
          info@alrovitadiet.com
        </a>
        <p className="text-gray-500 text-xs mt-4">
          &copy;2024 by ALRO Vita Diet.
        </p>
      </div>
    </footer>
  );
}
