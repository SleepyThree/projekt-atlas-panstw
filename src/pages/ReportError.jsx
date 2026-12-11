import { useState } from 'react'
import './ReportError.css'

function ReportError() {
  const [title, setTitle] = useState('')
  const [email, setEmail] = useState('')
  const [description, setDescription] = useState('')

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setSuccess('')

    if (title.trim().length < 3) {
      setError('Tytuł musi mieć przynajmniej 3 znaki.')
      return
    }

    if (!email.includes('@') || !email.includes('.')) {
      setError('Podaj poprawny adres e-mail.')
      return
    }

    if (description.trim().length < 10) {
      setError('Opis musi mieć przynajmniej 10 znaków.')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title,
            email,
            body: description,
          }),
        }
      )

      if (!response.ok) {
        throw new Error('Nie udało się wysłać zgłoszenia.')
      }

      setSuccess('Zgłoszenie zostało wysłane!')
      setTitle('')
      setEmail('')
      setDescription('')
    } catch {
      setError('Wystąpił błąd podczas wysyłania zgłoszenia.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="report-page">
      <h1>Zgłoś problem</h1>

      <p>
        Znalazłeś błąd w Atlasie Świata? Wypełnij formularz,
        a zgłoszenie zostanie wysłane.
      </p>

      <form className="report-form" onSubmit={handleSubmit}>
        <label htmlFor="report-title">Tytuł zgłoszenia</label>
        <input
          id="report-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Np. Nie wyświetla się flaga"
          required
        />

        <label htmlFor="report-email">Adres e-mail</label>
        <input
          id="report-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="twoj@email.com"
          required
        />

        <label htmlFor="report-description">Opis problemu</label>
        <textarea
          id="report-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Opisz dokładnie, co się stało..."
          rows="5"
          required
        />

        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Wysyłanie...' : 'Wyślij zgłoszenie'}
        </button>
      </form>
    </section>
  )
}

export default ReportError