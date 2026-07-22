import { useEffect } from "react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon, TypeIcon, AlignLeftIcon, SaveIcon } from "lucide-react";

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.log("Error in fetching note", error);
        toast.error("Failed to fetch the note");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted");
      navigate("/");
    } catch (error) {
      console.log("Error deleting the note:", error);
      toast.error("Failed to delete note");
    }
  };

  const handleSave = async () => {
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Please add a title or content");
      return;
    }

    setSaving(true);

    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note updated successfully");
      navigate("/");
    } catch (error) {
      console.log("Error saving the note:", error);
      toast.error("Failed to update note");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10 text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="size-5" />
              Back to Notes
            </Link>
            <button onClick={handleDelete} className="btn btn-error btn-outline shadow-sm hover:shadow-error/30 transition-all">
              <Trash2Icon className="size-5" />
              Delete Note
            </button>
          </div>

          <div className="card bg-base-100 shadow-2xl border border-primary/10 overflow-hidden relative">
            <div className="h-2 w-full bg-gradient-to-r from-primary to-accent absolute top-0 left-0"></div>
            
            <div className="card-body p-6 sm:p-10">
              <h2 className="card-title text-3xl font-extrabold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Edit Note
              </h2>

              <div className="form-control mb-6">
                <label className="label mb-1">
                  <span className="label-text font-medium text-base-content/80">Title</span>
                </label>
                <div className="relative">
                  <TypeIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-base-content/40" />
                  <input
                    type="text"
                    placeholder="Note title"
                    className="input input-lg pl-12 w-full bg-base-200 border-transparent focus:bg-base-100 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-lg font-bold"
                    value={note.title}
                    onChange={(e) => setNote({ ...note, title: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-control mb-8">
                <label className="label mb-1">
                  <span className="label-text font-medium text-base-content/80">Content</span>
                </label>
                <div className="relative">
                  <AlignLeftIcon className="absolute left-4 top-5 size-5 text-base-content/40" />
                  <textarea
                    placeholder="Write your note here..."
                    className="textarea textarea-lg pl-12 pt-5 w-full bg-base-200 border-transparent focus:bg-base-100 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all leading-relaxed resize-none h-64 text-base"
                    value={note.content}
                    onChange={(e) => setNote({ ...note, content: e.target.value })}
                  />
                </div>
              </div>

              <div className="card-actions justify-end">
                <button 
                  className="btn btn-primary btn-lg w-full sm:w-auto shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all" 
                  disabled={saving} 
                  onClick={handleSave}
                >
                  {saving ? (
                    <span className="loading loading-spinner loading-sm"></span>
                  ) : (
                    <SaveIcon className="size-5 mr-1" />
                  )}
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default NoteDetailPage;