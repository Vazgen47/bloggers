import { FaInstagram } from "react-icons/fa";

export default function NomineeCard({
  name,
  username,
  image,
  instagram,
  category,
}) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:border-white/30 hover:-translate-y-2">

      {/* Image */}
      <div className="relative overflow-hidden h-80">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full bg-white text-black text-xs font-semibold">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-white text-xl font-semibold">
          {name}
        </h3>

        <p className="text-gray-500 mt-2">
          @{username}
        </p>

        <div className="flex gap-3 mt-6">
          <a
            href={instagram}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-white hover:bg-white/10 transition"
          >
            <FaInstagram />
            Instagram
          </a>

          <button className="flex-1 py-3 rounded-xl bg-white text-black font-medium hover:scale-105 transition">
            Vote
          </button>
        </div>
      </div>
    </div>
  );
}