// Page 1: Home page (Server Component)
import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <main className="space-y-6">
      <section className="rounded-lg border bg-white p-6">
        <h1 className="text-3xl font-bold">
          Welcome to AIUB Course Registration System
        </h1>
        <p className="mt-2 text-gray-600">
          Review your academic profile and the registration rules before taking
          courses for this semester.
        </p>
      </section>

      <section className="rounded-lg border bg-white p-6">
        <h2 className="text-xl font-semibold">Student Information</h2>
        <div className="mt-3 space-y-1 text-sm">
          <p>
            <span className="font-semibold">Name:</span> {student.name}
          </p>
          <p>
            <span className="font-semibold">ID:</span> {student.id}
          </p>
          <p>
            <span className="font-semibold">Completed Courses:</span>{" "}
            {student.completed.join(", ")}
          </p>
        </div>
      </section>

      <section className="rounded-lg border bg-white p-6">
        <h2 className="text-xl font-semibold">Registration Rules</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-gray-700">
          <li>
            <span className="font-semibold">No Duplicate:</span> You cannot
            register for a course you have already taken.
          </li>
          <li>
            <span className="font-semibold">Prerequisite:</span> You must have
            completed every prerequisite of the course (courses with no
            prerequisite can be taken by anyone).
          </li>
          <li>
            <span className="font-semibold">Seat Limit:</span> Each course has a
            maximum of {MAX_SEATS} seats. Full courses cannot be taken.
          </li>
          <li>
            <span className="font-semibold">Credit Limit:</span> Total
            registered credits cannot exceed {MAX_CREDITS} credits.
          </li>
        </ol>
      </section>

      <div className="flex gap-3">
        <Link
          href="/registration/register"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Start Registration
        </Link>
        <Link
          href="/registration/courses"
          className="rounded-lg border bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          View Offered Courses
        </Link>
      </div>
    </main>
  );
}
