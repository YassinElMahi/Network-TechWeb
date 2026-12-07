import CVEntry from '../../components/CVEntry'
import {db} from  '@/db'
import { cvEntriesTable } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { Suspense } from 'react'


async function updateCVEntry(id: number, formData: FormData) {
  'use server'

  const title = String(formData.get('title') ?? '').trim()
  const employer = String(formData.get('employer') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()

  if (!title || !employer) return

  await db
    .update(cvEntriesTable)
    .set({ title, employer, description })
    .where(eq(cvEntriesTable.id, id))

  revalidatePath('/cv')
}

export default function CVPage() {
  return (
    <Suspense fallback={<p>Chargement du CV…</p>}>
      <CVContent />
    </Suspense>
  )
}

async function CVContent() {
  const entries = await db
    .select()
    .from(cvEntriesTable)
    .orderBy(cvEntriesTable.id)

  return (
    <main className="space-y-4 p-4">
      <h1 className="text-2xl font-bold">Yassin El Mahi Izikki</h1>
      <h2 className="text-2xl font-bold">Mon CV</h2>

     {entries.map((entry) => (
        <CVEntry key={entry.id} title={entry.title} employer={entry.employer}>
          <p>{entry.description}</p>
          <details className="mt-3 max-w-xl">
          <summary className="cursor-pointer font-medium text-blue-700 dark:text-blue-300">
            Modifier
          </summary>

          <form
          action={updateCVEntry.bind(null, entry.id)}
          className="mt-3 grid gap-4 rounded-lg border border-slate-300 p-4 dark:border-slate-700"
          >
          <label className="grid gap-1">
            Titre
          <input
          name="title"
          defaultValue={entry.title}
          className="w-full rounded-md border border-slate-400 px-3 py-2"
          />
          </label>

          <label className="grid gap-1">
            Établissement ou employeur
          <input
          name="employer"
          defaultValue={entry.employer}
          className="w-full rounded-md border border-slate-400 px-3 py-2"
          />
          </label>

          <label className="grid gap-1">
            Description
          <textarea
          name="description"
          defaultValue={entry.description}
          rows={4}
          className="w-full resize-y rounded-md border border-slate-400 px-3 py-2"
          />
          </label>

          <button
          type="submit"
          className="justify-self-start rounded-md bg-blue-900 px-4 py-2 text-white hover:bg-blue-800"
          >
            Enregistrer
          </button>
          </form>
          </details>
        </CVEntry>
      ))}
    </main>
  )  
}