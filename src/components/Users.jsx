import useFetch from "../hooks/useFetch";

export default function Users() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;

  if (!data || !Array.isArray(data)) {
    return <p>No users available.</p>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Users</h2>
      <ul className="list-disc pl-5">
        {data.map(user => (
          <li key={user.id} className="p-2 border-b">
            <span className="font-semibold">{user.name}</span> - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
