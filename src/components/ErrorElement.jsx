import { Link, useRouteError } from 'react-router'

function ErrorElement() {
  const error = useRouteError()

  return (
    <div className="message-page">
      <h1>Wystąpił błąd</h1>

      <p>
        {error?.statusText ||
          error?.message ||
          'Nie udało się otworzyć strony.'}
      </p>

      <Link to="/">
        Wróć na stronę główną
      </Link>
    </div>
  )
}

export default ErrorElement