import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({ note, setNotes }) => {
  const handleDelete = async (e, id) => {
    e.preventDefault(); // get rid of the navigation behaviour

    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id)); // get rid of the deleted one
      toast.success("Note deleted successfully");
    } catch (error) {
      console.log("Error in handleDelete", error);
      toast.error("Failed to delete note");
    }
  };

  return (
    <Link
      to={`/note/${note._id}`}
      className="card bg-base-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 
      border border-base-content/5 border-t-4 border-t-primary overflow-hidden group"
    >
      <div className="card-body p-5 sm:p-6">
        <h3 className="card-title text-lg sm:text-xl font-bold text-base-content group-hover:text-primary transition-colors line-clamp-1">{note.title}</h3>
        <p className="text-base-content/70 line-clamp-3 mt-2 leading-relaxed">{note.content}</p>
        <div className="card-actions justify-between items-center mt-4 pt-4 border-t border-base-content/5">
          <span className="text-xs font-medium text-base-content/50">
            {formatDate(new Date(note.createdAt))}
          </span>
          <div className="flex items-center gap-1">
            <div className="btn btn-ghost btn-sm btn-square text-base-content/70 hover:text-primary hover:bg-primary/10">
              <PenSquareIcon className="size-4 sm:size-5" />
            </div>
            <button
              className="btn btn-ghost btn-sm btn-square text-base-content/70 hover:text-error hover:bg-error/10 transition-colors"
              onClick={(e) => handleDelete(e, note._id)}
            >
              <Trash2Icon className="size-4 sm:size-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};
export default NoteCard;