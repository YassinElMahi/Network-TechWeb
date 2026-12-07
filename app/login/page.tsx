'use client'

import { useState, type FormEvent } from 'react'
import Field from '../../components/Field'

export default function LoginPage() {
  const [codeGenere, setCodeGenere] = useState('')
  const [message, setMessage] = useState('')

  function genererCode() {
    setCodeGenere(String(Math.floor(100000 + Math.random() * 900000)))
    setMessage('')
  }

  function verifierCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formulaire = new FormData(event.currentTarget)
    const codeSaisi = String(formulaire.get('code') ?? '').trim()

    setMessage(codeSaisi === codeGenere ? 'Code accepté.' : 'Code incorrect, réessaie.')
  }

  return (
    <main className="mx-auto max-w-sm p-4">
      <h1 className="mb-4 text-2xl font-bold">Connexion</h1>

      <form onSubmit={verifierCode} className="grid gap-4">
        <Field label="Adresse e-mail" type="email" />

        <button
          type="button"
          onClick={genererCode}
          className="justify-self-start rounded-md border px-4 py-2"
        >
          Générer un code
        </button>

        {codeGenere && <p>Code de test : <strong>{codeGenere}</strong></p>}

        <label className="grid gap-2">
          Code de vérification
          <input
            name="code"
            inputMode="numeric"
            maxLength={6}
            required
            className="w-full rounded-md border px-3 py-2"
          />
        </label>

        <button
          type="submit"
          disabled={!codeGenere}
          className="justify-self-start rounded-md bg-blue-900 px-4 py-2 text-white disabled:opacity-50"
        >
          Se connecter
        </button>

        <p role="status">{message}</p>
      </form>
    </main>
  )
}