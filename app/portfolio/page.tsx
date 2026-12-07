import { Suspense } from 'react'
import { addProject, editProject, getProjects, removeProject } from '@/lib/projects'

export default function PortfolioPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Mes projets</h1>

      <form action={addProject} className="grid gap-4">
        <label htmlFor="title" className="grid gap-2 font-medium">
          Titre
          <input
            id="title"
            name="title"
            required
            className="w-full rounded-md border border-slate-400 px-3 py-2 font-normal dark:border-slate-300"
          />
        </label>

        <label htmlFor="description" className="grid gap-2 font-medium">
          Description
          <textarea
            id="description"
            name="description"
            rows={5}
            required
            className="w-full resize-y rounded-md border border-slate-400 px-3 py-2 font-normal dark:border-slate-300"
          />
        </label>

        <button
          type="submit"
          className="justify-self-start rounded-md bg-blue-900 px-4 py-2 text-white hover:bg-blue-800"
        >
          Ajouter le projet
        </button>
      </form>

      <section className="mt-8 border-t border-slate-300 pt-6 dark:border-slate-700">
        <h2 className="mb-4 text-xl font-semibold">Projets ajoutés</h2>

        <Suspense fallback={<p>Chargement des projets…</p>}>
          <ProjectList />
        </Suspense>
      </section>
    </main>
  )
}

async function ProjectList() {
  const projects = await getProjects()

  return (
    <ul className="space-y-3">
      {projects.map((project) => (
        <li
          key={project.id}
          className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900"
        >
          <h3 className="wrap-break-word text-lg font-semibold">{project.title}</h3>
          <p className="mt-1 whitespace-pre-wrap wrap-break-word text-slate-700 dark:text-slate-300">
          {project.description}
          </p>
          <div className="mt-4 grid gap-3">
            <details>
            <summary className="cursor-pointer font-medium text-blue-700 dark:text-blue-300">
              Modifier
            </summary>

          <form action={editProject.bind(null, project.id)} className="mt-3 grid gap-3">
            <label className="grid gap-1">
              Titre
            <input
            name="title"
            defaultValue={project.title}
            required
            className="w-full rounded-md border border-slate-400 px-3 py-2"/>
            </label>

            <label className="grid gap-1">
              Description
            <textarea
            name="description"
            defaultValue={project.description}
            rows={4}
            required
            className="w-full rounded-md border border-slate-400 px-3 py-2"/>
            </label>

            <button type="submit" className="justify-self-start rounded-md bg-blue-900 px-4 py-2 text-white">
              Enregistrer
            </button>
          </form>
          </details>

          <form action={removeProject.bind(null, project.id)}>
            <button type="submit" className="rounded-md bg-red-100 px-3 py-2 text-red-800">
              Supprimer
            </button>
          </form>
          </div>
        </li>
      ))}
    </ul>
  )
}