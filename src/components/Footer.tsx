const trustSignals = [
  "Full batch traceability from raw material to delivery",
  "MSDS and compliance documentation built in",
  "Precise decimal calculations — no floating-point errors",
  "Multi-language interface",
  "QR code labeling included",
];

export const Footer = () => {
  return (
    <footer className="bg-gray-950 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10">
          {trustSignals.map((signal) => (
            <div key={signal} className="flex items-center gap-2 text-sm text-gray-400">
              <span className="text-green-500">✓</span>
              {signal}
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">C</span>
            </div>
            <span className="font-semibold text-white">ChemERP</span>
          </div>
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} ChemERP. All rights reserved.
          </p>
          <a
            href="mailto:hello@chemerp.io"
            className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            hello@chemerp.io
          </a>
        </div>
      </div>
    </footer>
  );
};
