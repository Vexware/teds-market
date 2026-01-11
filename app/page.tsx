export default function Home() {
  return (
    <div className="p-20 grid grid-cols-2 gap-10">
      <div>
        <h1 className="text-5xl font-bold">
          High-Grade Tools.<br />
          <span className="text-purple-400">Pro-Level Results.</span>
        </h1>
        <p className="mt-6 text-gray-400">
          Ted’s Market provides premium gaming tools for serious players.
        </p>

        <a href="/store" className="inline-block mt-8 bg-purple-500 px-6 py-3 rounded-lg">
          Open Marketplace
        </a>
      </div>

      <div className="bg-[#11131f] rounded-xl h-96 flex items-center justify-center">
        Game Art
      </div>
    </div>
  );
}
