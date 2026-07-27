import Navbar from "../components/Navbar";
import AddBookForm from "../components/AddBookForm";
import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";

function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <h2 className="text-4xl font-bold text-white mb-3">
          Welcome to Shelfie 📚
        </h2>

        <p className="text-slate-400 text-lg mb-6">
          Manage your personal library easily.
        </p>

        {/* Search */}
        <SearchBar />

        {/* Search Results */}
        <BookList type="search" />

        {/* Add Book Form */}
        <AddBookForm />

        {/* Your Library */}
        <BookList type="library" />

      </div>
    </div>
  );
}

export default Home;