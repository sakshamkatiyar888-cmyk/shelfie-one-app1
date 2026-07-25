function Navbar() {
  return (
    <nav className="bg-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-white">
           Shelfie
        </h1>

        <span className="text-slate-300">
          Personal Reading Tracker
        </span>

      </div>
    </nav>
  );
}

export default Navbar;