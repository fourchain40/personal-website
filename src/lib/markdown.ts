import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const contentDirectory = path.join(process.cwd(), "content");

export async function getNowContent(): Promise<{
  contentHtml: string;
  updatedAt: string;
}> {
  const fullPath = path.join(contentDirectory, "now.md");
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(content);

  return {
    contentHtml: processedContent.toString(),
    updatedAt: data.updatedAt ?? null,
  };
}
