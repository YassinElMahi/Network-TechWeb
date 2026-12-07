import { Suspense } from 'react'
import { addTask, editTask, getTasks, removeTask } from '@/lib/tasks'

export default function TasksPage() {
  return (
    <main className="mx-auto my-8 w-full max-w-xl px-4">
      <section className="space-y-5 rounded-2xl bg-indigo-50 p-5 text-slate-900 sm:p-6">
        <h1 className="text-2xl font-bold">Mes tâches</h1>

        <form action={addTask} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            name="title"
            aria-label="Nouvelle tâche"
            placeholder="Nouvelle tâche"
            className="min-w-0 flex-1 rounded-lg border border-indigo-300 bg-white px-3 py-2"
            required
          />
          <button type="submit" className="rounded-lg bg-indigo-700 px-4 py-2 text-white">
            Ajouter
          </button>
        </form>

        <Suspense fallback={<p>Chargement des tâches…</p>}>
          <TaskList />
        </Suspense>
      </section>
    </main>
  )
}

async function TaskList() {
  const tasks = await getTasks()

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li key={task.id} className="rounded-lg border border-indigo-200 bg-white p-3">
          <form action={editTask} className="flex flex-wrap items-center gap-3">
            <input type="hidden" name="id" value={task.id} />

            <label className="flex min-w-0 flex-1 items-center gap-2">
              <input type="checkbox" name="done" defaultChecked={task.done} />
              <span className="break-words">{task.title}</span>
            </label>

            <div className="flex flex-wrap gap-2">
              <button type="submit" className="rounded-lg bg-indigo-700 px-3 py-2 text-white">
                Enregistrer
              </button>
              <button
                type="submit"
                formAction={removeTask.bind(null, task.id)}
                className="rounded-lg bg-red-100 px-3 py-2 text-red-800"
              >
                Supprimer
              </button>
            </div>
          </form>
        </li>
      ))}
    </ul>
  )
}