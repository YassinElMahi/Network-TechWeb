'use server'

import { revalidatePath } from 'next/cache'
import { db } from '@/db'
import { projectsTable } from '@/db/schema'
import { eq } from 'drizzle-orm'

export async function getProjects() {
  return db.select().from(projectsTable)
}

export async function addProject(form: FormData) {
  const title = String(form.get('title') ?? '').trim()
  const description = String(form.get('description') ?? '').trim()

  if (!title || !description) return

  await db.insert(projectsTable).values({ title, description })
  revalidatePath('/portfolio')
}

export async function editProject(id: number, formData: FormData) {
  const title = String(formData.get('title') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()

  if (!title || !description) return

  await db
    .update(projectsTable)
    .set({ title, description })
    .where(eq(projectsTable.id, id))

  revalidatePath('/portfolio')
}

export async function removeProject(id: number) {
  await db.delete(projectsTable).where(eq(projectsTable.id, id))
  revalidatePath('/portfolio')
}