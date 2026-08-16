function ErrorMessage({ message }) {
  return (
    <div className="error-box" role="alert">
      <span className="error-icon">!</span>

      <div>
        <strong>Something went wrong</strong>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default ErrorMessage;