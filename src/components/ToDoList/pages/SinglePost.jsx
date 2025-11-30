import { useParams, useNavigate } from "react-router-dom";

export default function SinglePost() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h1>Post #{id}</h1>

      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}