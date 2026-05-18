import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { PainPoints } from "./components/PainPoints";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { Objections } from "./components/Objections";
import { DemoForm } from "./components/DemoForm";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <Features />
        <HowItWorks />
        <Objections />
        <DemoForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
