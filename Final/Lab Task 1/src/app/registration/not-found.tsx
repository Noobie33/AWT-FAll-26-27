// Custom 404 page inside the registration layout
import Link from "next/link";

export default function RegistrationNotFound() {
  return (
    <main className="rounded-lg border bg-white p-10 text-center">
      <h1 className="text-4xl font-bold text-gray-900">404</h1>
      <p className="mt-2 text-base text-gray-600">
        This course could not be found.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/registration/courses"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to Courses
        </Link>
        <Link
          href="/registration"
          className="rounded-lg border bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}
