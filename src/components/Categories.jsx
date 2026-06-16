import { Link } from "react-router-dom";

const categories = [
  "Beauty Blog",
  "Expert Blog",
  "Family Blog",
  "Fashion Blog",
  "Food Blog",
  "Fun Blog",
  "Health Blog",
  "Lifestyle Blog",
  "Masters of the Mic",
  "Mommy Blog",
  "Psychology Blog",
  "Travel Blog",
];

function slugify(text) {
  return text.toLowerCase().replace(/\s+/g, "-");
}

export default function Categories() {
  return (
    <section className="py-32 bg-[#0a0a0a] text-white relative overflow-hidden">
      
      {/* Նուրբ background լույս վերևի կենտրոնում */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-white/[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 animate-fadeUp">

        {/* Header Section */}
        <div className="text-center mb-24">
          <span className="text-white/40 text-xs uppercase tracking-[0.3em] block mb-3">
            Categories
          </span>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-shine">
            Award Categories
          </h2>
        </div>

        {/* Grid Systems */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/category/${slugify(category)}`}
              className="group p-6 rounded-xl border border-white/5 bg-white/[0.01] text-white/70 hover:text-white hover:border-white/20 hover:bg-white/[0.03] hover:shadow-[0_12px_40px_rgba(255,255,255,0.03)] active:scale-[0.98] transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex items-center justify-between"
            >
              <span className="text-sm font-medium tracking-wide transition-colors duration-300">
                {category}
              </span>
              
              {/* Նուրբ սլաք, որը hover-ի ժամանակ շարժվում է աջ */}
              <span className="text-xs opacity-0 -translate-x-2 group-hover:opacity-40 group-hover:translate-x-0 transition-all duration-300 font-mono">
                →
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}