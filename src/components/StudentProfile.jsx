function StudentProfile({ student, totalTasks, completedTasks }) {
  return (
    <section className="profile-card">
      <h2 style={{ marginBottom: "1rem" }}>Profil Mahasiswa</h2>
      <div className="profile-row">
        <strong>Nama Lengkap</strong>
        <span>{student.name}</span>
      </div>
      <div className="profile-row">
        <strong>NIM</strong>
        <span>{student.nim}</span>
      </div>
      <div className="profile-row">
        <strong>Program Studi</strong>
        <span>{student.major}</span>
      </div>
      <div className="profile-row">
        <strong>Mata Kuliah</strong>
        <span>Pengembangan Aplikasi Web (Pertemuan 7)</span>
      </div>
      <div className="profile-row">
        <strong>Progress Tugas</strong>
        <span>
          {completedTasks} dari {totalTasks} tugas selesai
        </span>
      </div>
    </section>
  );
}

export default StudentProfile;
