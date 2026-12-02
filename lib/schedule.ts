import type { GymClass } from "@/types/gym";

export const getFreeSpots = (gymClass: GymClass) => {
  return gymClass.capacity - gymClass.booked;
};

export const formatPrice = (price: number) => `${price} ₽`;

export const getTotalFreeSpots = (list: GymClass[]) =>
  list.reduce((sum, cls) => sum + getFreeSpots(cls), 0);

export const formatFreeSpots = (cls: GymClass) => {
  const receivedSpots = getFreeSpots(cls);
  return receivedSpots > 0 ? `Свободных мест: ${receivedSpots}` : "Мест нет";
};

export function bookClass(list: GymClass[], classId: number) {
  return list.map((cls) => {
    if (cls.id === classId && getFreeSpots(cls) > 0)
      return {
        ...cls,
        booked: cls.booked + 1,
      };
    return cls;
  });
}
