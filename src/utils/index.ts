import { promises as fs } from "node:fs";
import path from "node:path";

export const getAllRoutes = async ({
  dir,
}: {
  dir: string;
}): Promise<{ routes: string[] }> => {
  const entries = await fs.readdir(dir, {
    recursive: true,
    withFileTypes: true,
  });

  const slugs = entries
    ?.filter((entry) => entry.isFile() && entry.name === "page.mdx")
    ?.map((entry) => {
      const relativePath = path.relative(
        dir,
        path.join(entry.parentPath, entry.name),
      );
      return path.dirname(relativePath);
    })
    // remove backslashes and convert to forward slashes
    // example: \blog\how-to-use-optional-chaining -> \blog\how-to-use-optional-chaining
    ?.map((slug) => slug.replace(/\\/g, "/"));

  return {
    routes: slugs ?? [],
  };
};
