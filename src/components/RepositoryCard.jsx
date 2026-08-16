function RepositoryCard({ repository }) {
  return (
    <article className="repository-card">
      <div className="repository-header">
        <div className="repository-icon">
          ◇
        </div>

        <a
          href={repository.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repository-name"
        >
          {repository.name}
        </a>
      </div>

      <p className="repository-description">
        {repository.description ||
          "No description available for this repository."}
      </p>

      <div className="repository-meta">
        {repository.language && (
          <span className="repo-language">
            <span className="language-dot"></span>
            {repository.language}
          </span>
        )}

        <span>
          ⭐ {repository.stargazers_count}
        </span>

        <span>
          🍴 {repository.forks_count}
        </span>
      </div>

      <div className="repository-footer">
        <span>
          Updated{" "}
          {new Date(repository.updated_at).toLocaleDateString()}
        </span>

        <a
          href={repository.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-link"
        >
          View ↗
        </a>
      </div>
    </article>
  );
}

export default RepositoryCard;