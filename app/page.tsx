import { member, classes } from "@/lib/data";
import { Schedule } from "@/components/Schedule";

const memberClasses = classes.filter((cls) =>
  member.bookedClassIds.includes(cls.id),
);

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <h1 className="mb-10 text-3xl font-bold text-gray-800">Расписание</h1>
      <Schedule classes={classes} />

      <h2 className="mt-4 text-amber-700">Мой кабинет</h2>
      <p className="text-gray-700">
        {member.name} · Абонемент: {member.membership?.type ?? "Нет абонемента"}
      </p>

      <ul className="mt-4 text-nowrap text-gray-900">
        {memberClasses.map((cls) => (
          <li key={cls.id}>{cls.title}</li>
        ))}
      </ul>
    </div>
  );
}
