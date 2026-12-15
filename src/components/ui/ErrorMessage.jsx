export default function ErrorMessage({ message }) {
  return message ? (
    <p role="alert" className="notice error">
      {message}
    </p>
  ) : null
}
