import { useTasks } from '../hooks/useTasks';
import styles from '../../../App.module.css'; // Reusing global app styles for layout

export const TaskInput = () => {
  const { addTask } = useTasks();

  const handleAction = async (formData: FormData) => {
    const title = formData.get('title') as string;
    if (!title?.trim()) return;

    addTask(title.trim());
  };

  return (
    <form action={handleAction} className={styles.inputGroup}>
      <input
        name="title"
        type="text"
        placeholder="What needs to be done?"
        className={styles.input}
        required
      />
      <button type="submit" className={styles.button}>
        Add
      </button>
    </form>
  );
};
