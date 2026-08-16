function ProfileCard({ user }) {
  return (
    <section className="profile-card">
      <div className="profile-main">
        <img
          className="profile-avatar"
          src={user.avatar_url}
          alt={`${user.login}'s GitHub avatar`}
        />

        <div className="profile-info">
          <h2>{user.name || user.login}</h2>

          <p className="profile-username">
            @{user.login}
          </p>

          {user.bio && (
            <p className="profile-bio">
              {user.bio}
            </p>
          )}

          <a
            className="profile-link"
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub Profile ↗
          </a>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat">
          <strong>{user.public_repos}</strong>
          <span>Repositories</span>
        </div>

        <div className="stat">
          <strong>{user.followers}</strong>
          <span>Followers</span>
        </div>

        <div className="stat">
          <strong>{user.following}</strong>
          <span>Following</span>
        </div>
      </div>
    </section>
  );
}

export default ProfileCard;