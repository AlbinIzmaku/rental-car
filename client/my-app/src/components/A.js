import Link from "next/link";

export default function A({ href, children }) {
  return (
    <Link href={href} className="text-gray-700 hover:text-blue-600">
      {children}
    </Link>
  );
}
