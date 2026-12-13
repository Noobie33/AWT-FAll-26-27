// Main page linking to AIUB Course Registration System
import Link from "next/link";

export default function MainPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-4 p-10">
      <h1 className="text-3xl font-bold">AWT Lab Task 1</h1>
      <p className="text-gray-600">AIUB Course Registration System</p>
      <div className="flex flex-col gap-2">
        <Link href="/registration" className="text-blue-600 underline">
          Go to Registration Home
        </Link>
        <Link href="/registration/courses" className="text-blue-600 underline">
          Go to Offered Courses
        </Link>
        <Link href="/registration/register" className="text-blue-600 underline">
          Go to Course Registration
        </Link>
      </div>
    </main>
  );
}
