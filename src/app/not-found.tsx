import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-100 to-blue-900 text-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
          404
        </h1>
        <h2 className="text-2xl text-blue-600 mb-6 font-mono">
          Page Not Found
        </h2>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
