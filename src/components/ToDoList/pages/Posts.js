import { Link } from "react-router-dom";

const articles = [
  { id: 1, title: "First Article" },
  { id: 2, title: "Second Article" },
  { id: 3, title: "Third Article" },
];

export default function Posts() {
  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {articles.map((post) => (
          <li key={post.id}>
            <Link to={/posts/$`{post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}