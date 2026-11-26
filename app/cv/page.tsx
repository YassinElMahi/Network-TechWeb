import CVEntry from '../../components/CVEntry'
import {db} from  '@/db'
import { cvEntriesTable } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'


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

export default async function CVPage() {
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
          <details>
           <summary>Modifier</summary>

          <form action={updateCVEntry.bind(null, entry.id)}>
          
          <label>
            Titre
            <input name="title" defaultValue={entry.title} />
          </label>

          <label>
            Établissement ou employeur
            <input name="employer" defaultValue={entry.employer} />
          </label>

          <label>
            Description
            <textarea name="description" defaultValue={entry.description} />
          </label>
          
          <button type="submit">Enregistrer</button>
          </form>
          </details>
        </CVEntry>
      ))}
    </main>
  )  
}