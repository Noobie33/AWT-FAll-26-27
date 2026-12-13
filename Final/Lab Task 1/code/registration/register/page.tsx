"use client";

import { useState } from "react";
import Link from "next/link";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
  type Student,
} from "../data";

// Component 1: Student info bar
function StudentInfo({ student }: { student: Student }) {
  return (
    <div className="rounded-lg border bg-white px-4 py-3 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-semibold">Student:</span> {student.name} (
          {student.id})
        </div>
        <div>
          <span className="font-semibold">Completed Courses:</span>{" "}
          {student.completed.join(", ")}
        </div>
      </div>
    </div>
  );
}

// Component 2: Single offered course row with Take button
function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (code: string) => void;
}) {
  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;
  const urlCode = course.code.replace(" ", "-");

  return (
    <tr className="border-b last:border-b-0">
      <td className="px-3 py-2 font-medium whitespace-nowrap">
        <Link
          href={`/registration/courses/${urlCode}`}
          className="text-blue-600 underline hover:text-blue-800"
        >
          {course.code}
        </Link>
      </td>
      <td className="px-3 py-2">{course.name}</td>
      <td className="px-3 py-2 text-center">{course.credits}</td>
      <td className="px-3 py-2 whitespace-nowrap">
        {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}
      </td>
      <td className="px-3 py-2 whitespace-nowrap">
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td className="px-3 py-2 whitespace-nowrap">
        {isFull ? (
          <span className="font-semibold text-red-600">FULL</span>
        ) : (
          <span className="text-green-700">{seatsLeft} seats left</span>
        )}
      </td>
      <td className="px-3 py-2">
        <button
          onClick={() => onTake(course.code)}
          className="rounded border bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Take
        </button>
      </td>
    </tr>
  );
}

// Component 3: Registered courses panel with Drop button and total credits
function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="rounded-lg border bg-white p-4">
      <div className="flex items-center justify-between border-b pb-2">
        <h2 className="text-lg font-semibold">Registered Courses</h2>
        <span className="text-sm font-semibold text-blue-700">
          Total credits: {totalCredits} / {MAX_CREDITS}
        </span>
      </div>

      {registered.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500">
          No courses registered yet. Click Take to add a course.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {registered.map((c) => (
            <li
              key={c.code}
              className="flex items-center justify-between rounded border px-3 py-2 text-sm"
            >
              <div>
                <p className="font-semibold">{c.code}</p>
                <p className="text-xs text-gray-600">
                  {c.name} ({c.credits} cr)
                </p>
              </div>
              <button
                onClick={() => onDrop(c.code)}
                className="rounded border border-red-300 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Main Register Page (Client Component)
export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: No duplicate
    const alreadyTaken = registered.some((c) => c.code === course.code);
    if (alreadyTaken) {
      setMessage({
        text: `You have already taken ${course.code}.`,
        type: "error",
      });
      return;
    }

    // Rule 2: Prerequisite
    const hasPrereq = course.prereq.every((p) => student.completed.includes(p));
    if (!hasPrereq) {
      const missingPrereq = course.prereq.find(
        (p) => !student.completed.includes(p)
      );
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrereq}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    // Rule 4: Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All 4 rules passed: add course and update seat count
    setRegistered([...registered, course]);
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    );
    setMessage({
      text: `${course.code} registered successfully.`,
      type: "success",
    });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c
      )
    );
    setMessage({
      text: `${code} dropped successfully.`,
      type: "success",
    });
  }

  return (
    <main className="space-y-4">
      <StudentInfo student={student} />

      {message && (
        <div
          className={
            message.type === "success"
              ? "rounded-lg border border-green-300 bg-green-50 px-4 py-2.5 text-sm font-medium text-green-800"
              : "rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800"
          }
        >
          {message.text}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="overflow-x-auto rounded-lg border bg-white lg:col-span-2">
          <h1 className="border-b px-4 py-3 text-lg font-semibold">
            Offered Courses ({courses.length})
          </h1>
          <table className="w-full text-left text-xs">
            <thead className="border-b bg-gray-100 text-gray-700">
              <tr>
                <th className="px-3 py-2">Code</th>
                <th className="px-3 py-2">Course Name</th>
                <th className="px-3 py-2 text-center">Cr</th>
                <th className="px-3 py-2">Prereq</th>
                <th className="px-3 py-2">Seats</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <CourseRow key={c.code} course={c} onTake={handleTake} />
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-1">
          <RegisteredList
            registered={registered}
            totalCredits={totalCredits}
            onDrop={handleDrop}
          />
        </div>
      </div>
    </main>
  );
}
