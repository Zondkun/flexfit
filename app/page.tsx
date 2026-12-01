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

const getFreeSpots = (gymClass: GymClass) => {
  return gymClass.capacity - gymClass.booked;
};

const formatPrice = (price: number) => `${price} ₽`;

const getTotalFreeSpots = (list: GymClass[]) =>
  list.reduce((sum, cls) => sum + getFreeSpots(cls), 0);

const sortedClasses = classes.toSorted((a, b) => a.time.localeCompare(b.time));

const formatFreeSpots = (cls: GymClass) => {
  const receivedSpots: number = getFreeSpots(cls);
  return receivedSpots > 0 ? `Свободных мест: ${receivedSpots}` : "Мест нет";
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <h1 className="mb-10 text-3xl font-bold text-gray-800">Расписание</h1>
      <p className="mb-5 text-3xl font-bold text-gray-600">
        Всего свободных мест: {getTotalFreeSpots(classes)}
      </p>

      <ul className="text-gray-900">
        {sortedClasses.map((cls) => (
          <li key={cls.id}>
            {cls.time} · {cls.title} · {cls.trainer} · {formatPrice(cls.price)}{" "}
            · {formatFreeSpots(cls)}
          </li>
        ))}
      </ul>
    </div>
  );
}
