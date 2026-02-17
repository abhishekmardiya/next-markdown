import Link from "next/link";
import path from "node:path";
import { getAllRoutes } from "@/utils";

const formatSlugToTitle = (slug: string): string => {
  const segment = slug.split("/").pop() ?? slug;
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

export async function BlogLinks() {
  const appDir = path.join(process.cwd(), "src", "app");
  const { routes } = await getAllRoutes({ dir: appDir });

  const blogRoutes = routes.filter(
    (route) => route.startsWith("blog/") && route !== "blog"
  );

  return (
    <ul className="text-gray-800 dark:text-zinc-300 list-disc pl-5 space-y-1">
      {blogRoutes.map((slug) => (
        <li key={slug} className="pl-1">
          <Link
            href={`/${slug}`}
            className="underline hover:text-blue-500"
          >
            {formatSlugToTitle(slug)}
          </Link>
        </li>
      ))}
    </ul>
  );
}
