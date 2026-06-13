export default function Toast({ message }) {
  return (
    <section className="toast-stack" aria-live="polite">
      {message ? <div className="toast">{message}</div> : null}
    </section>
  );
}
