import { BookXIcon } from "lucide-react";
import { Link } from "react-router";

const NotesNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-base-200 rounded-2xl border border-base-content/5">
      <div className="bg-base-100 p-4 rounded-full shadow-sm mb-4">
        <BookXIcon className="size-12 text-primary/60" strokeWidth={1.5} />
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-base-content mb-2">No notes found</h3>
      <p className="text-base-content/60 max-w-sm mb-6">
        You haven't created any notes yet. Start organizing your thoughts by creating your first note!
      </p>
      <Link to="/create" className="btn btn-primary shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
        Create First Note
      </Link>
    </div>
  );
};

export default NotesNotFound;