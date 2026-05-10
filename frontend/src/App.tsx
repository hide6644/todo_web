import styles from './App.module.css'
import { TaskList } from './features/tasks/components/TaskList'
import { TaskInput } from './features/tasks/components/TaskInput'

function App() {
  return (
    <div className={styles.container}>
      <title>Deep Space Tasks</title>
      <meta name="description" content="A premium task management experience" />
      <main className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.title}>Tasks</h1>
        </header>

        <TaskInput />

        <TaskList />
      </main>
    </div>
  )
}

export default App
