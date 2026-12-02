export type GymClass = {
  id: number;
  title: string;
  trainer: string;
  time: string; // формат "HH:MM", например "09:30"
  capacity: number; // всего мест
  booked: number; // уже записались
  price: number;
};

export type Membership = {
  type: string;
  expireAt: string;
};

export type Member = {
  name: string;
  membership: Membership | null;
  bookedClassIds: number[];
};
