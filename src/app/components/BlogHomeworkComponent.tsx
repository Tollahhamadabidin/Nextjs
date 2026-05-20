import Link from "next/link";

interface BlogType {
  id: number;
  title: string;
  body: string;
}

export default function BlogHomeworkComponent({ id, title, body }: BlogType) {
  return (
    <div className="relative bg-gray-50 px-6 pt-10 pb-10 border-b border-gray-200">
      <Link href={`/bloghomework/${id}`}>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 hover:text-blue-600">
            {title}
          </h2>
          <p className="mt-3 text-gray-500">{body}</p>
        </div>
      </Link>
    </div>
  );
}
