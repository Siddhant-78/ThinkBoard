import { ArrowLeftIcon, TypeIcon, AlignLeftIcon, SendIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import api from "../lib/axios";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);
    try {
      await api.post("/notes", {
        title,
        content,
      });

      toast.success("Note created successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error creating note", error);
      if (error.response?.status === 429) {
        toast.error("Slow down! You're creating notes too fast", {
          duration: 4000,
          icon: "💀",
        });
      } else {
        toast.error("Failed to create note");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>

          <div className="card bg-base-100 shadow-2xl border border-primary/10 overflow-hidden relative">
            <div className="h-2 w-full bg-gradient-to-r from-primary to-accent absolute top-0 left-0"></div>
            
            <div className="card-body p-6 sm:p-10">
              <h2 className="card-title text-3xl font-extrabold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Create New Note
              </h2>
              
              <form onSubmit={handleSubmit}>
                <div className="form-control mb-6">
                  <label className="label mb-1">
                    <span className="label-text font-medium text-base-content/80">Title</span>
                  </label>
                  <div className="relative">
                    <TypeIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-base-content/40" />
                    <input
                      type="text"
                      placeholder="What's this note about?"
                      className="input input-lg pl-12 w-full bg-base-200 border-transparent focus:bg-base-100 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-base font-medium"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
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
                      placeholder="Write your thoughts down here..."
                      className="textarea textarea-lg pl-12 pt-5 w-full bg-base-200 border-transparent focus:bg-base-100 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none h-48 text-base leading-relaxed"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                    />
                  </div>
                </div>

                <div className="card-actions justify-end">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg w-full sm:w-auto shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all" 
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="loading loading-spinner loading-sm"></span>
                    ) : (
                      <SendIcon className="size-5 mr-1" />
                    )}
                    {loading ? "Creating..." : "Create Note"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CreatePage;