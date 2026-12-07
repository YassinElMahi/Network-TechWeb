import { registerUser } from '@/lib/register'


export default function RegisterPage() {
  return (
  <main className="mx-auto my-8 w-full max-w-md px-4">
    <section className="rounded-2xl bg-indigo-50 p-6 text-slate-900">
      <h1 className="mb-5 text-2xl font-bold">Inscription</h1>

      <form action={registerUser} className="grid gap-4">
        <label className="grid gap-2">
          E-mail
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            className="w-full rounded-lg border border-indigo-300 bg-white px-3 py-2"
          />
        </label>

        <button
          type="submit"
          className="justify-self-start rounded-lg bg-indigo-700 px-4 py-2 font-medium text-white"
        >
          Créer un utilisateur
        </button>
      </form>
    </section>
  </main>
)
}