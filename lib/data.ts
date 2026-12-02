import type { GymClass, Member } from "@/types/gym";

export const classes: GymClass[] = [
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

export const member: Member = {
  name: "Ольга",
  membership: { type: "VIP", expireAt: "12.10.2027" },
  bookedClassIds: [3, 4, 99],
};
