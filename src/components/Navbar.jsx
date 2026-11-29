function Navbar({ activeTab, onSelectTab, student }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "tasks", label: "Daftar Tugas" },
    { id: "profile", label: "Profil Mahasiswa" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="brand">
          <span className="brand-title">EduTask React</span>
          <span className="brand-student">
            {student.name} • NIM: {student.nim}
          </span>
        </div>

        <nav className="nav-links" aria-label="Navigasi Utama">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-btn ${activeTab === item.id ? "active" : ""}`}
              onClick={() => onSelectTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
