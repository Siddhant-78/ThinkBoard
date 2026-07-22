import { Link } from "react-router";
import { PlusIcon } from "lucide-react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-base-300/80 backdrop-blur-md border-b border-base-content/10 transition-all duration-300">
      <div className="mx-auto max-w-6xl px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <h1 className="text-2xl sm:text-3xl font-bold text-primary font-mono tracking-tight">ThinkBoard</h1>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to={"/create"} className="btn btn-primary btn-sm sm:btn-md shadow-md shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
              <PlusIcon className="size-4 sm:size-5" />
              <span className="hidden sm:inline">New Note</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;