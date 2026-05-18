import { useState, type FormEvent } from "react";

interface FormData {
  name: string;
  company: string;
  email: string;
  size: string;
  challenge: string;
}

export const DemoForm = () => {
  const [form, setForm] = useState<FormData>({
    name: "",
    company: "",
    email: "",
    size: "",
    challenge: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="demo" className="py-20 px-6 bg-gray-900">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
            ✓
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">You're booked!</h2>
          <p className="text-gray-400">
            We'll reach out within 1 business day to confirm your demo time. Check your inbox at{" "}
            <span className="text-blue-400">{form.email}</span>.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="demo" className="py-20 px-6 bg-gray-900">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Get started
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            See how it handles your operation — in 30 minutes.
          </h2>
          <p className="text-gray-400 mt-4">
            No sales pressure, no generic pitch. A live walkthrough tailored to your production setup.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 border border-gray-700 rounded-2xl p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Full name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Smith"
                className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Company name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Acme Chemicals GmbH"
                className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Work email <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="jane@acmechemicals.com"
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Company size <span className="text-red-400">*</span>
            </label>
            <select
              required
              value={form.size}
              onChange={(e) => setForm({ ...form, size: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-sm"
            >
              <option value="" disabled>Select company size</option>
              <option value="1-20">1 – 20 employees</option>
              <option value="20-100">20 – 100 employees</option>
              <option value="100-500">100 – 500 employees</option>
              <option value="500+">500+ employees</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Biggest challenge right now{" "}
              <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <textarea
              rows={3}
              value={form.challenge}
              onChange={(e) => setForm({ ...form, challenge: e.target.value })}
              placeholder="e.g. We can't trace batches back to raw material suppliers for audits..."
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 rounded-xl transition-colors text-lg"
          >
            Book My Free Demo
          </button>

          <p className="text-center text-xs text-gray-500">
            We respond within 1 business day.
          </p>
        </form>
      </div>
    </section>
  );
};
