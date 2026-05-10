import styles from './App.module.css'

function App() {
  return (
    <div className={styles.container}>
      <main className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.title}>Tasks</h1>
        </header>

        <section className={styles.inputGroup}>
          <input 
            type="text" 
            placeholder="What needs to be done?" 
            className={styles.input}
          />
          <button className={styles.button}>
            Add
          </button>
        </section>

        <section>
          {/* Task list will go here in Phase 3 */}
          <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', marginTop: '2rem' }}>
            Your tasks will appear here.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
