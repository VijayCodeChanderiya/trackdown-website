import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { BlogPostForm } from "@/components/admin/blog-post-form";

export default async function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await db.blogPost.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Blog Posts</span>
      <h1 className="font-display font-semibold text-2xl mt-2 mb-8">Edit post</h1>
      <BlogPostForm post={post} />
    </div>
  );
}
