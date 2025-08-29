import useForm from "../hooks/useForm";

export default function Login() {
  const { values, handleChange, resetForm } = useForm({ email: "", password: "" });

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Login data:", values);
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <h2 className="text-lg font-bold">Login</h2>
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
      <button type="submit" className="p-2 bg-blue-500 text-white">Login</button>
    </form>
  );
}
