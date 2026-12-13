// Shared layout and navigation bar for all registration pages
import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/registration"
            className="text-lg font-bold text-blue-700"
          >
            AIUB Registration
          </Link>

          <div className="flex gap-4 text-sm font-medium">
            <Link
              href="/registration"
              className="rounded px-3 py-1 hover:bg-gray-100"
            >
              Home
            </Link>
            <Link
              href="/registration/courses"
              className="rounded px-3 py-1 hover:bg-gray-100"
            >
              Courses
            </Link>
            <Link
              href="/registration/courses/CSC-2106"
              className="rounded px-3 py-1 hover:bg-gray-100"
            >
              Course Detail
            </Link>
            <Link
              href="/registration/register"
              className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-6 py-6">{children}</div>
    </div>
  );
}
