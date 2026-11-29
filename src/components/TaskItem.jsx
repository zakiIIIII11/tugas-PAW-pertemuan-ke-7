import { useState } from "react";
import Badge from "./Badge";

function TaskItem({ task, onToggleStatus, onDeleteTask }) {
  const [showDetail, setShowDetail] = useState(false);

  const getPriorityVariant = (priority) => {
    if (priority === "Tinggi") return "danger";
    if (priority === "Sedang") return "warning";
    return "info";
  };

  return (
    <article className={`task-card ${task.completed ? "completed" : ""}`}>
      <div className="task-top">
        <div>
          <h4 className="task-title">{task.title}</h4>
          <div className="task-badges">
            <Badge text={task.course} variant="info" />
            <Badge
              text={`Prioritas: ${task.priority}`}
              variant={getPriorityVariant(task.priority)}
            />
            <Badge
              text={task.completed ? "Selesai" : "Belum Selesai"}
              variant={task.completed ? "success" : "warning"}
            />
          </div>
        </div>
        <span className="task-deadline">Deadline: {task.deadline}</span>
      </div>

      {showDetail && (
        <div className="task-detail">
          <strong>Catatan Tugas:</strong> {task.notes}
        </div>
      )}

      <div className="task-actions">
        <button
          type="button"
          className="btn-success"
          onClick={() => onToggleStatus(task.id)}
        >
          {task.completed ? "Tandai Belum Selesai" : "Tandai Selesai"}
        </button>

        <button
          type="button"
          className="btn-outline"
          onClick={() => setShowDetail((prev) => !prev)}
        >
          {showDetail ? "Sembunyikan Detail" : "Lihat Detail"}
        </button>

        <button
          type="button"
          className="btn-danger"
          onClick={() => onDeleteTask(task.id)}
        >
          Hapus
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
