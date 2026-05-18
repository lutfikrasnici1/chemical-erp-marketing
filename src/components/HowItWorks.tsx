const steps = [
  {
    step: "01",
    title: "Book a demo",
    description:
      "Tell us about your operation. We'll tailor the walkthrough to your production process and compliance requirements.",
  },
  {
    step: "02",
    title: "See it live",
    description:
      "Watch a 30-minute demo covering the features most relevant to your team — batch tracking, formulas, compliance, or finance.",
  },
  {
    step: "03",
    title: "Start with confidence",
    description:
      "Onboarding support included. Your data, your workflows, your system. Up and running in days, not months.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-blue-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">
            How it works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            From demo to live in days.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={s.step} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-blue-200 -translate-x-8 z-0" />
              )}
              <div className="relative z-10 bg-white rounded-2xl p-6 shadow-sm border border-blue-100">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
