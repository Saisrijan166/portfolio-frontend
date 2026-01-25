// src/app/page.tsx

export default function LandingPage() {
  return (
    <div className="flex items-center justify-center h-screen flex-col text-black">
      <h1 className="text-4xl mb-4">Welcome to SrijanOS</h1>

      <a
        href="/home"
        className="mt-4 px-6 py-3 border border-white rounded-lg text-xl hover:bg-white hover:text-black transition"
      >
        Enter Desktop
      </a>
    </div>
  );
}
