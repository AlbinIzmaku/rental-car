export default function Button({ children }) {
  return (
    <button
      type="submit"
      className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
    >
      {children}
    </button>
  );
}
