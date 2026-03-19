"use client";

export default function ContactForm() {
  return (
    <section className="relative py-16">
      <div className="absolute inset-0 flex">
        <div className="w-1/4 bg-teal hidden md:block" />
        <div className="flex-1 bg-white" />
        <div className="w-1/4 bg-teal hidden md:block" />
      </div>
      <div className="relative max-w-lg mx-auto px-4">
        <h2 className="text-4xl text-center font-light mb-10" style={{ color: "var(--color-teal)" }}>Write me a message</h2>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              className="w-full border border-black px-3 py-2 text-sm outline-none focus:border-teal transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              className="w-full border border-black px-3 py-2 text-sm outline-none focus:border-teal transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              className="w-full border border-black px-3 py-2 text-sm outline-none focus:border-teal transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              className="w-full border border-black px-3 py-2 text-sm outline-none focus:border-teal transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Leave us a message...
            </label>
            <textarea
              rows={5}
              className="w-full border border-black px-3 py-2 text-sm outline-none focus:border-teal transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white py-3 text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
