type GymClass = {
  id: number;
  title: string;
  trainer: string;
  time: string; // формат "HH:MM", например "09:30"
  capacity: number; // всего мест
  booked: number; // уже записались
  price: number;
};

const classes: GymClass[] = [
  {
    id: 1,
    title: "Общий зал",
    trainer: "Анастасия",
    time: "11:30",
    capacity: 10,
    booked: 10,
    price: 800,
  },
  {
    id: 2,
    title: "Бокс",
    trainer: "Олег",
    time: "18:00",
    capacity: 15,
    booked: 10,
    price: 1000,
  },
  {
    id: 3,
    title: "Пилатес",
    trainer: "Анна",
    time: "10:00",
    capacity: 8,
    booked: 5,
    price: 900,
  },
  {
    id: 4,
    title: "Калланетика",
    trainer: "Анна",
    time: "15:00",
    capacity: 10,
    booked: 10,
    price: 600,
  },
  {
    id: 5,
    title: "Табата",
    trainer: "Валерия",
    time: "10:00",
    capacity: 6,
    booked: 2,
    price: 1100,
  },
];

type Membership = {
  type: string;
  expireAt: string;
};

type Member = {
  name: string;
  membership: Membership | null;
  bookedClassIds: number[];
};

type ClassCardProps = { gymClass: GymClass };

const getFreeSpots = (gymClass: GymClass) => {
  return gymClass.capacity - gymClass.booked;
};

const formatPrice = (price: number) => `${price} ₽`;

const getTotalFreeSpots = (list: GymClass[]) =>
  list.reduce((sum, cls) => sum + getFreeSpots(cls), 0);

const formatFreeSpots = (cls: GymClass) => {
  const receivedSpots = getFreeSpots(cls);
  return receivedSpots > 0 ? `Свободных мест: ${receivedSpots}` : "Мест нет";
};

function ClassCard({ gymClass }: ClassCardProps) {
  return (
    <li>
      {gymClass.time} · {gymClass.title} · {gymClass.trainer} ·{" "}
      {formatPrice(gymClass.price)} · {formatFreeSpots(gymClass)}
    </li>
  );
}

function bookClass(list: GymClass[], classId: number) {
  return list.map((cls) => {
    if (cls.id === classId && getFreeSpots(cls) > 0)
      return {
        ...cls,
        booked: cls.booked + 1,
      };
    return cls;
  });
}

const afterFirstBooking = bookClass(classes, 3); // Пилатес - места есть
const afterSecondBooking = bookClass(afterFirstBooking, 4); // Калланетика - заполнено
const sortedClasses = afterSecondBooking.toSorted((a, b) =>
  a.time.localeCompare(b.time),
);

const member: Member = {
  name: "Ольга",
  membership: { type: "VIP", expireAt: "12.10.2027" },
  bookedClassIds: [3, 4, 99],
};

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
