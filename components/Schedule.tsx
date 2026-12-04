"use client";
import { getTotalFreeSpots, bookClass } from "@/lib/schedule";
import { ClassCard } from "./ClassCard";
import { useState } from "react";
import type { GymClass } from "@/types/gym";

type ScheduleProps = { classes: GymClass[] };

export function Schedule({ classes }: ScheduleProps) {
  const [classList, setClassList] = useState(classes);

  const sortedClasses = classList.toSorted((a, b) =>
    a.time.localeCompare(b.time),
  );

  function handleBook(id: number) {
    setClassList((prev) => bookClass(prev, id));
  }

  return (
    <>
      <p className="mb-5 text-3xl font-bold text-gray-600">
        Всего свободных мест: {getTotalFreeSpots(classList)}
      </p>
      <ul className="text-gray-900">
        {sortedClasses.map((cls) => (
          <ClassCard
            key={cls.id}
            gymClass={cls}
            onBook={() => handleBook(cls.id)}
          />
        ))}
      </ul>
    </>
  );
}
