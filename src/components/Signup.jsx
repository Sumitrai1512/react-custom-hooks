import useForm from "../hooks/useForm";

export default function Signup() {
  const { values, handleChange, resetForm } = useForm({ username: "", email: "", password: "" });

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Signup data:", values);
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <h2 className="text-lg font-bold">Signup</h2>
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={values.username}
        onChange={handleChange}
        className="block p-2 my-2 border"
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={values.email}
        onChange={handleChange}
        className="block p-2 my-2 border"
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
        className="block p-2 my-2 border"
      />
      <button type="submit" className="p-2 bg-green-500 text-white">Signup</button>
    </form>
  );
}
