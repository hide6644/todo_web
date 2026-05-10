import { useTasks } from '../hooks/useTasks';
import { TaskItem } from './TaskItem';
import styles from './TaskList.module.css';

export const TaskList = () => {
  const { tasks, isLoading, error } = useTasks();

  if (isLoading) {
    return <div className={styles.loading}>Loading tasks...</div>;
  }

  if (error) {
    return (
      <div className={styles.emptyState}>
        <p>Something went wrong. Please try again later.</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>✨</div>
        <h3>Inbox Zero</h3>
        <p>All tasks completed! Enjoy your day.</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
};
