import { getTotalFreeSpots, bookClass } from "@/lib/schedule";
import { ClassCard } from "@/components/ClassCard";
import { member, classes } from "@/lib/data";

const afterFirstBooking = bookClass(classes, 3); // Пилатес - места есть
const afterSecondBooking = bookClass(afterFirstBooking, 4); // Калланетика - заполнено
const sortedClasses = afterSecondBooking.toSorted((a, b) =>
  a.time.localeCompare(b.time),
);

const memberClasses = classes.filter((cls) =>
  member.bookedClassIds.includes(cls.id),
);

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <h1 className="mb-10 text-3xl font-bold text-gray-800">Расписание</h1>
      <p className="mb-5 text-3xl font-bold text-gray-600">
        Всего свободных мест: {getTotalFreeSpots(afterSecondBooking)}
      </p>

      <ul className="text-gray-900">
        {sortedClasses.map((cls) => (
          <ClassCard key={cls.id} gymClass={cls} />
        ))}
      </ul>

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
