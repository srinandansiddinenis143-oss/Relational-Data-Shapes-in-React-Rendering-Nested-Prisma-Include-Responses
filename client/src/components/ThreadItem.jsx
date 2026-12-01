import PropTypes from "prop-types";

const PLACEHOLDER_AVATAR = "/placeholder-avatar.svg";

// Renders one thread from the nested Prisma include response:
//   { id, title, body, author: { name, avatarUrl } | null, _count: { comments } }
export default function ThreadItem({ thread }) {
  // author can be null (seeded rows with no author), so read it with ?. and fall back.
  const author = thread.author ?? null;
  const authorName = author?.name || "Unknown author";
  const avatarUrl = author?.avatarUrl || PLACEHOLDER_AVATAR;
  const replyCount = thread._count?.comments ?? 0;

  return (
    <li className="thread">
      <div className="thread-top">
        <img
          className="avatar"
          src={avatarUrl}
          alt={author ? `${authorName}'s avatar` : "Unknown author"}
          onError={(e) => {
            // A broken avatar URL falls back to the placeholder instead of a broken image.
            if (!e.currentTarget.src.endsWith(PLACEHOLDER_AVATAR)) {
              e.currentTarget.src = PLACEHOLDER_AVATAR;
            }
          }}
        />

        <div className="thread-main">
          <h3>{thread.title}</h3>
          <p className="meta">by {authorName}</p>
        </div>

        <span className="badge">
          {replyCount} {replyCount === 1 ? "reply" : "replies"}
        </span>
      </div>

      <p>{thread.body}</p>
    </li>
  );
}

ThreadItem.propTypes = {
  thread: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    author: PropTypes.shape({
      name: PropTypes.string,
      avatarUrl: PropTypes.string,
    }),
    _count: PropTypes.shape({
      comments: PropTypes.number,
    }),
  }).isRequired,
};
