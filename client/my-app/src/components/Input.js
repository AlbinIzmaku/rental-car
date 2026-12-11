export default function Input({ type }) {
  return (
    <input
      type={type}
      className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
      placeholder="Enter your name"
    />
  );
}
