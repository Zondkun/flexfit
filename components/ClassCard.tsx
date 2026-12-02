import type { GymClass } from "@/types/gym";
import { formatPrice, formatFreeSpots } from "@/lib/schedule";

type ClassCardProps = { gymClass: GymClass };

export function ClassCard({ gymClass }: ClassCardProps) {
  return (
    <li>
      {gymClass.time} · {gymClass.title} · {gymClass.trainer} ·{" "}
      {formatPrice(gymClass.price)} · {formatFreeSpots(gymClass)}
    </li>
  );
}
