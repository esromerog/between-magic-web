import editIcon from "@/app/assets/figma/icon-edit.svg";
import Icon from "@/app/components/mask-icon";

// A label, its value, and optionally a pencil. Used on "review the details" and
// "your account".
export default function DetailRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit?: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <p className="min-w-0 wrap-break-word">
        {label}
        <br />
        <strong>{value}</strong>
      </p>
      {onEdit && (
        <button
          type="button"
          aria-label={`edit ${label}`}
          className="-mr-3 grid size-12 shrink-0 cursor-pointer place-items-center rounded-full"
          onClick={onEdit}
        >
          <Icon src={editIcon} />
        </button>
      )}
    </div>
  );
}
