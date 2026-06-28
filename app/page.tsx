export default function Home() {
  return (
    <main className="min-h-screen bg-yellow-50 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
        <h1 className="text-5xl font-bold text-purple-600">
          Lucy Math Adventure
        </h1>

        <p className="mt-6 text-xl">
          Welcome Lucy!
        </p>

        <button className="mt-8 rounded-xl bg-purple-600 px-8 py-4 text-white text-xl">
          ⭐ Start Today's Mission
        </button>
      </div>
    </main>
  );
}