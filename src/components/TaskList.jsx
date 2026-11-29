import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggleStatus, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>
          Tidak ada tugas yang ditemukan. Tambahkan tugas baru atau ubah kata
          kunci pencarian.
        </p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
