"use client";
import React from "react";
import { useRouter } from "next/navigation";
import type { Course } from "@/types";
import CourseDetails from "@/components/CourseDetails"; // <-- Your file should start with "use client"

export default function ClientCourseDetailsBridge({ course }: { course: Course }) {
  const router = useRouter();

  return (
   <CourseDetails course={course} onBack={() => router.back()} />
  );
}