interface BadgeProps {
  count: number;
}

export default function Badge({ count }: BadgeProps) {
  let color = "bg-gray-100 text-gray-700";
  if (count >= 10) {
    color = "bg-red-100 text-red-800";
  } else if (count >= 5) {
    color = "bg-orange-100 text-orange-800";
  } else if (count >= 2) {
    color = "bg-yellow-100 text-yellow-800";
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold transition-transform hover:scale-110 ${color}`}
    >
      {count} {count === 1 ? "report" : "reports"}
    </span>
  );
}
