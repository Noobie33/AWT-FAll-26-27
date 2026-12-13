// Page 3: Course Detail page (Server Component)
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

async function CourseDetailContent({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;
  const hasPrereq = course.prereq.every((p) => student.completed.includes(p));
  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  return (
    <main className="space-y-6">
      <div className="rounded-lg border bg-white p-6">
        <p className="text-sm font-medium text-blue-600">{course.code}</p>
        <h1 className="mt-1 text-3xl font-bold">{course.name}</h1>

        <div className="mt-4 space-y-2 text-sm">
          <p>
            <span className="font-semibold">Credits:</span> {course.credits}
          </p>
          <p>
            <span className="font-semibold">Prerequisite:</span>{" "}
            {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}
          </p>
          <p>
            <span className="font-semibold">Seats:</span> {course.enrolled} /{" "}
            {MAX_SEATS} (
            {isFull ? (
              <span className="font-semibold text-red-600">FULL</span>
            ) : (
              <span className="text-green-700">{seatsLeft} seats left</span>
            )}
            )
          </p>
        </div>

        <div className="mt-6 rounded-lg border p-4">
          <h2 className="text-base font-semibold">
            Eligibility for {student.name} ({student.id})
          </h2>
          <p className="mt-1 text-xs text-gray-600">
            Completed Courses: {student.completed.join(", ")}
          </p>

          {hasPrereq ? (
            <p className="mt-3 font-semibold text-green-700">Eligible</p>
          ) : (
            <p className="mt-3 font-semibold text-red-600">
              Not eligible: missing {missingPrereq}
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          href="/registration/courses"
          className="rounded-lg border bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          Back to Courses
        </Link>
        <Link
          href="/registration/register"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go to Register
        </Link>
      </div>
    </main>
  );
}

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <Suspense fallback={<p className="text-sm text-gray-500">Loading...</p>}>
      <CourseDetailContent params={params} />
    </Suspense>
  );
}
