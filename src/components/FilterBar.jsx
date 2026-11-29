function FilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  showForm,
  onToggleForm,
}) {
  const filterOptions = ["Semua", "Belum Selesai", "Selesai"];

  return (
    <div className="filter-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Cari judul tugas atau mata kuliah..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <div className="filter-actions">
        {filterOptions.map((option) => (
          <button
            key={option}
            type="button"
            className={`filter-btn ${statusFilter === option ? "active" : ""}`}
            onClick={() => onStatusFilterChange(option)}
          >
            {option}
          </button>
        ))}

        <button type="button" className="btn-primary" onClick={onToggleForm}>
          {showForm ? "Tutup Form" : "+ Tambah Tugas"}
        </button>
      </div>
    </div>
  );
}

export default FilterBar;
