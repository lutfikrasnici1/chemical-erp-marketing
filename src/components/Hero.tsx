export const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
          Built for chemical manufacturers
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
          Total Control Over Every{" "}
          <span className="text-blue-600">Batch, Invoice</span>{" "}
          & Audit.
        </h1>

        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          The ERP built specifically for chemical manufacturers. Track materials from supplier lot to finished product, pass audits with confidence, and run your entire operation from one system.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#demo"
            className="w-full sm:w-auto bg-blue-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors text-lg shadow-lg shadow-blue-200"
          >
            Book a Free Demo
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto text-gray-600 font-medium px-8 py-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors text-lg"
          >
            See features →
          </a>
        </div>

        <p className="text-sm text-gray-400 mt-4">
          No commitment. 30-minute live walkthrough tailored to your operation.
        </p>

        <div className="mt-16 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 px-4 py-3 flex items-center gap-2 border-b border-gray-100">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
            <span className="ml-2 text-xs text-gray-400 font-mono">ChemERP — Production Dashboard</span>
          </div>
          <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Active Batches", value: "24", change: "+3 today" },
              { label: "Compliance Score", value: "100%", change: "Audit ready" },
              { label: "Materials In Stock", value: "142", change: "3 low stock" },
              { label: "Open Orders", value: "18", change: "€84,200 value" },
            ].map((stat) => (
              <div key={stat.label} className="bg-gray-50 rounded-xl p-4 text-left">
                <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-blue-600 mt-1">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
