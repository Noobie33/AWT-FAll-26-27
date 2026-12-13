// Page 2: Offered Courses page (Server Component)
import Link from "next/link";
import { initialCourses, MAX_SEATS, type Course } from "../data";

function OfferedCourseRow({ course }: { course: Course }) {
  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;
  const urlCode = course.code.replace(" ", "-");

  return (
    <tr className="border-b last:border-b-0">
      <td className="px-4 py-2.5 font-medium whitespace-nowrap">
        <Link
          href={`/registration/courses/${urlCode}`}
          className="text-blue-600 underline hover:text-blue-800"
        >
          {course.code}
        </Link>
      </td>
      <td className="px-4 py-2.5">{course.name}</td>
      <td className="px-4 py-2.5">{course.credits}</td>
      <td className="px-4 py-2.5 whitespace-nowrap">
        {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}
      </td>
      <td className="px-4 py-2.5 whitespace-nowrap">
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td className="px-4 py-2.5 whitespace-nowrap">
        {isFull ? (
          <span className="font-semibold text-red-600">FULL</span>
        ) : (
          <span className="text-green-700">{seatsLeft} seats left</span>
        )}
      </td>
    </tr>
  );
}

export default function OfferedCoursesPage() {
  return (
    <main className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Offered Courses</h1>
          <p className="text-sm text-gray-600">
            Total Courses: {initialCourses.length} — Click a course code to view
            details and eligibility.
          </p>
        </div>
        <Link
          href="/registration/register"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go to Register
        </Link>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Course Name</th>
              <th className="px-4 py-3">Credits</th>
              <th className="px-4 py-3">Prerequisite</th>
              <th className="px-4 py-3">Seats</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((c) => (
              <OfferedCourseRow key={c.code} course={c} />
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
