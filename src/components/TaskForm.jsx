import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Sedang");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !course.trim() || !deadline) {
      setError("Judul tugas, mata kuliah, dan tenggat waktu wajib diisi.");
      return;
    }

    onAddTask({
      id: Date.now(),
      title: title.trim(),
      course: course.trim(),
      deadline,
      priority,
      notes: notes.trim() || "Tidak ada catatan tambahan.",
      completed: false,
    });

    setTitle("");
    setCourse("");
    setDeadline("");
    setPriority("Sedang");
    setNotes("");
    setError("");
  };

  return (
    <form className="task-form-card" onSubmit={handleSubmit}>
      <h3>Tambah Tugas Kuliah Baru</h3>

      {error && <div className="form-error">{error}</div>}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="title">Judul Tugas</label>
          <input
            id="title"
            type="text"
            placeholder="Contoh: Membuat Komponen React"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="course">Mata Kuliah</label>
          <input
            id="course"
            type="text"
            placeholder="Contoh: Pengembangan Aplikasi Web"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="deadline">Tenggat Waktu</label>
          <input
            id="deadline"
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority">Prioritas</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Tinggi">Tinggi</option>
            <option value="Sedang">Sedang</option>
            <option value="Rendah">Rendah</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="notes">Catatan (Opsional)</label>
        <textarea
          id="notes"
          rows="2"
          placeholder="Ketentuan tugas, link referensi, atau catatan lainnya..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <button type="submit" className="btn-primary">
        Simpan Tugas
      </button>
    </form>
  );
}

export default TaskForm;
