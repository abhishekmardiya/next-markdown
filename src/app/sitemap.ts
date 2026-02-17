import { SITE_URL } from "@/constants";
import { getBlogSlugs } from "@/utils";

export default async function sitemap() {
  const slugs = await getBlogSlugs();

  const blogs = slugs.map((slug) => ({
    url: `${SITE_URL}/${slug}`,
    lastModified: new Date().toISOString(),
  }));

  return blogs;
}
