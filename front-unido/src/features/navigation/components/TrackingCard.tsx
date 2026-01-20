import { Edit2, Trash2 } from "lucide-react";
import { MapPreview } from "./MapPreview";

type Props = {
  direccion: string;
  fecha: string;
  onDelete: () => void;
  onEdit: () => void;
};

export const TrackingCard = ({
  direccion,
  fecha,
  onDelete,
  onEdit,
}: Props) => {
  return (
    <div className="tracking-card">
      <div className="tracking-info">
        <p className="tracking-address">{direccion}</p>
        <span className="tracking-date">{fecha}</span>
      </div>

      <MapPreview address={direccion} />

      <div className="card-actions">
        <button className="btn-edit" onClick={onEdit}>
          <Edit2 size={18} />
          Editar
        </button>

        <button className="btn-delete" onClick={onDelete}>
          <Trash2 size={18} />
          Eliminar
        </button>
      </div>
    </div>
  );
};