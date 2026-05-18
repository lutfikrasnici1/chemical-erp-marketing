const objections = [
  {
    question: "We've tried ERP before. It was too complex.",
    answer:
      "This is built specifically for chemical manufacturers — not adapted from a generic system. You won't pay for features you'll never use, and the UI is designed around how your teams actually work.",
  },
  {
    question: "Our team works in multiple languages.",
    answer:
      "The UI supports multiple languages out of the box. No workarounds, no translation plugins. Switch language per user, not per deployment.",
  },
  {
    question: "We're not sure it fits our process.",
    answer:
      "That's exactly what the demo is for. Bring your toughest workflow question. We'll show you how it handles your specific production setup.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Most companies are up and running within days. Onboarding support is included, and we migrate your existing data so nothing is lost.",
  },
];

export const Objections = () => {
  return (
    <section id="faq" className="py-20 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Common questions.
          </h2>
        </div>

        <div className="space-y-4">
          {objections.map((o) => (
            <div
              key={o.question}
              className="border border-gray-100 rounded-2xl p-6 hover:border-blue-100 transition-colors"
            >
              <h3 className="font-semibold text-gray-900 mb-2">{o.question}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{o.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
