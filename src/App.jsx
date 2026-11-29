import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import FilterBar from "./components/FilterBar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import StudentProfile from "./components/StudentProfile";
import Footer from "./components/Footer";

const INITIAL_TASKS = [
  {
    id: 1,
    title: "Membuat Aplikasi Component-Based UI dengan React",
    course: "Pengembangan Aplikasi Web",
    deadline: "2026-11-30",
    priority: "Tinggi",
    notes:
      "Minimal 5 komponen terpisah, menerapkan props, state, dan event handling.",
    completed: false,
  },
  {
    id: 2,
    title: "Merancang ERD Basis Data Perpustakaan",
    course: "Sistem Basis Data",
    deadline: "2026-11-28",
    priority: "Sedang",
    notes: "Export diagram dalam format PDF dan sertakan relasi normalisasi.",
    completed: true,
  },
  {
    id: 3,
    title: "Latihan Algoritma Dijkstra & BFS",
    course: "Struktur Data & Algoritma",
    deadline: "2026-12-03",
    priority: "Rendah",
    notes: "Kerjakan soal latihan modul bab 6.",
    completed: false,
  },
];

function App() {
  const student = {
    name: "Hilmi Zaki Ibrahim",
    nim: "1247050072",
    major: "Teknik Informatika",
  };

  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleAddTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
    setShowForm(false);
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleToggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.course.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "Semua" ||
      (statusFilter === "Selesai" && task.completed) ||
      (statusFilter === "Belum Selesai" && !task.completed);

    return matchesSearch && matchesStatus;
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="app-wrapper">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        student={student}
      />

      <main className="main-content">
        {activeTab === "profile" ? (
          <StudentProfile
            student={student}
            totalTasks={totalTasks}
            completedTasks={completedTasks}
          />
        ) : (
          <>
            <div className="page-header">
              <h1>
                {activeTab === "dashboard"
                  ? "Dashboard Tugas Kuliah"
                  : "Kelola Daftar Tugas"}
              </h1>
              <p>
                Pantau progres, tambah tugas baru, dan kelola deadline
                perkuliahan Anda.
              </p>
            </div>

            {activeTab === "dashboard" && (
              <section className="stats-grid">
                <StatCard
                  title="Total Tugas"
                  value={totalTasks}
                  subtitle="Semua mata kuliah"
                  variant="primary"
                />
                <StatCard
                  title="Tugas Selesai"
                  value={completedTasks}
                  subtitle="Sudah dikerjakan"
                  variant="success"
                />
                <StatCard
                  title="Belum Selesai"
                  value={pendingTasks}
                  subtitle="Perlu segera diselesaikan"
                  variant="warning"
                />
              </section>
            )}

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              showForm={showForm}
              onToggleForm={() => setShowForm((prev) => !prev)}
            />

            {showForm && <TaskForm onAddTask={handleAddTask} />}

            <TaskList
              tasks={filteredTasks}
              onToggleStatus={handleToggleStatus}
              onDeleteTask={handleDeleteTask}
            />
          </>
        )}
      </main>

      <Footer student={student} />
    </div>
  );
}

export default App;
