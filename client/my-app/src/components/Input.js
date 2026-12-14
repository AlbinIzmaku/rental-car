export default function Input({ ...props }) {
  return (
    <input
      {...props}
      className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
      placeholder="Enter your name"
    />
  );
}
