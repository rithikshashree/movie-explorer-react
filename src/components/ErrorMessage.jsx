export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-box error-box" role="alert">
      <h2>Something went wrong</h2>
      <p>{message}</p>
      {onRetry && <button className="button" onClick={onRetry}>Try again</button>}
    </div>
  );
}