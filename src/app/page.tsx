export default function HomePage() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-5xl font-extrabold mb-6">
          Greetings, I am <span className="text-indigo-700">Intazar Khan</span>
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          I architect dynamic, future-proof digital ecosystems leveraging{" "}
          <span className="font-semibold">Next.js, TypeScript, and TailwindCSS</span>.  
          My work embodies precision, innovation, and corporate-level scalability.
        </p>
        <a
          href="/services"
          className="px-6 py-3 bg-indigo-700 text-white rounded-lg shadow hover:bg-indigo-800 transition"
        >
          Explore My Expertise
        </a>
      </div>

      {/* Right Side Image */}
      <div className="flex justify-center">
        <img
          src="/khan.jpg"
          alt="Corporate Hero"
          className="rounded-xl shadow-2xl w-96 object-cover"
        />
      </div>
    </section>
  );
}
