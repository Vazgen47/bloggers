import { Link } from "react-router-dom";

export default function NomineeCard({ nominee }) {
  return (
    <div className="card animate-fadeUp p-5 text-white">

      {/* IMAGE */}
      <img
        src={nominee.image}
        className="w-full h-64 object-cover rounded-xl"
      />

      {/* INFO */}
      <div className="mt-4">
        <h3 className="text-xl font-semibold">{nominee.name}</h3>
        <p className="text-gray-400">@{nominee.username}</p>

        {/* Instagram */}
        <a
          href={nominee.instagram}
          target="_blank"
          className="text-pink-400 mt-2 inline-block"
        >
          Instagram →
        </a>

        {/* VOTE */}
        <Link
          to={`/vote?name=${nominee.name}&image=${nominee.image}`}
          className="btn-glow mt-4 block bg-white text-black py-2 rounded-xl font-bold"
        >
          Vote →
        </Link>
      </div>

    </div>
  );
}