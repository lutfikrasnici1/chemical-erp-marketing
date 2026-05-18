const problems = [
  {
    icon: "📋",
    title: "Compliance Risk",
    description:
      "Auditors want full batch histories. Spreadsheets can't give you that. One missing record can cost you a certification.",
  },
  {
    icon: "🔀",
    title: "Disconnected Tools",
    description:
      "One tool for inventory, another for sales, another for accounting. Nothing talks to each other. Data lives in silos.",
  },
  {
    icon: "💸",
    title: "Costly Calculation Errors",
    description:
      "Floating-point errors in financial and chemical quantity calculations are silent and expensive. Spreadsheets lie.",
  },
];

export const PainPoints = () => {
  return (
    <section className="py-20 px-6 bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">
            The Problem
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Still managing chemical production in spreadsheets?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p) => (
            <div
              key={p.title}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-6"
            >
              <div className="text-3xl mb-4">{p.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
