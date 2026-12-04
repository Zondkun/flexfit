import type { GymClass } from "@/types/gym";
import { formatPrice, formatFreeSpots } from "@/lib/schedule";

type ClassCardProps = {
  gymClass: GymClass;
  onBook: () => void;
};

export function ClassCard({ gymClass, onBook }: ClassCardProps) {
  return (
    <li>
      {gymClass.time} · {gymClass.title} · {gymClass.trainer} ·{" "}
      {formatPrice(gymClass.price)} · {formatFreeSpots(gymClass)}
      <button onClick={onBook} className="ml-6 bg-amber-800 text-blue-200">
        Записаться
      </button>
    </li>
  );
}
