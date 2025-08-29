import useFetch from "../hooks/useFetch";

export default function Posts() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/posts");

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Posts</h2>
      <ul>
        {Array.isArray(data) && data.length > 0 ? (
          data.slice(0, 5).map((post) => (
            <li key={post.id} className="p-2 border-b">
              {post.title}
            </li>
          ))
        ) : (
          <p>No posts available</p>
        )}
      </ul>
    </div>
  );
}
