import type { Task } from '../services/taskService';
import { useTasks } from '../hooks/useTasks';
import styles from './TaskItem.module.css';

interface TaskItemProps {
  task: Task;
}

export const TaskItem = ({ task }: TaskItemProps) => {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <li className={styles.item}>
      <div className={styles.left}>
        <div 
          className={`${styles.checkbox} ${task.completed ? styles.checked : ''}`}
          onClick={() => toggleTask(task.id, !task.completed)}
        >
          {task.completed && <span className={styles.checkMark}>✓</span>}
        </div>
        <span className={`${styles.title} ${task.completed ? styles.completed : ''}`}>
          {task.title}
        </span>
      </div>
      
      <button 
        className={styles.deleteBtn}
        onClick={() => deleteTask(task.id)}
        aria-label="Delete task"
      >
        ✕
      </button>
    </li>
  );
};
