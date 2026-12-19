import Link from "next/link";
import { FiAlertCircle, FiHome } from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-10">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-12">
        {/* 404 Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50">
          <FiAlertCircle className="text-blue-600" size={40} />
        </div>

        {/* Error Code */}
        <h1 className="text-7xl font-extrabold tracking-tight text-blue-600">
          404
        </h1>

        {/* Title */}
        <h2 className="mt-5 text-2xl font-bold text-slate-800">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-500">
          Sorry, the page youre looking for doesnt exist or may have been moved.
          Please check the URL or return to the homepage.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <FiHome size={17} />
            Back to Home
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-10 border-t border-slate-100 pt-5">
          <p className="text-xs text-slate-400">
            Support Center · Were here to help
          </p>
        </div>
      </div>
    </main>
  );
}
