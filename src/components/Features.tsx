const features = [
  {
    icon: "🔬",
    title: "Batch Traceability",
    description:
      "Track every raw material lot through production to finished product — with a full audit trail, automatically. QR code labels included.",
    badge: "Compliance",
  },
  {
    icon: "⚗️",
    title: "Formula Management",
    description:
      "Manage chemical formulas and recipes with full version control. Every ingredient, every quantity, every change — recorded and traceable.",
    badge: "Production",
  },
  {
    icon: "📄",
    title: "MSDS & Compliance",
    description:
      "Store Material Safety Data Sheets against materials. Hazardous material classifications and handling requirements always at hand during audits.",
    badge: "Safety",
  },
  {
    icon: "💰",
    title: "Sales, Invoicing & Ledger",
    description:
      "From quotation to invoice to payment — all connected to production. Precise decimal arithmetic on every financial calculation.",
    badge: "Finance",
  },
  {
    icon: "📊",
    title: "Analytics & Reporting",
    description:
      "Production efficiency, inventory turnover, and cost analysis — visible in real time, not end-of-month surprises.",
    badge: "Insights",
  },
  {
    icon: "🌍",
    title: "Multi-Language UI",
    description:
      "Switch the interface language without switching systems. Built for teams across borders and international operations.",
    badge: "Global",
  },
];

const badgeColors: Record<string, string> = {
  Compliance: "bg-green-100 text-green-700",
  Production: "bg-blue-100 text-blue-700",
  Safety: "bg-orange-100 text-orange-700",
  Finance: "bg-purple-100 text-purple-700",
  Insights: "bg-yellow-100 text-yellow-700",
  Global: "bg-pink-100 text-pink-700",
};

export const Features = () => {
  return (
    <section id="features" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">
            Features
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            One system. End-to-end visibility.
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Everything a chemical manufacturer needs — in one connected platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{f.icon}</span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badgeColors[f.badge]}`}>
                  {f.badge}
                </span>
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
