import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
      <h1 className="text-9xl font-extrabold text-red-600 mb-4">404</h1>
      <p className="text-2xl sm:text-3xl mb-6 text-gray-300">
        Ooops! La página que buscas no está disponible.
      </p>
      <Link href="/">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition">
          Volver al inicio
        </button>
      </Link>
    </div>
  );
}
