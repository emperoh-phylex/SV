import { supabase } from "../../../lib/Supabase";


export default async function BlogPostPage({ params }) {
  const { id } = params;

  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id);

  if (error || !posts || posts.length === 0)
    return <p className="p-6 text-center">Post not found</p>;

  const post = posts[0];

  return (
    <div className="max-w-3xl mx-auto p-6">
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-64 object-cover rounded mb-4"
        />
      )}
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-600 mb-6">{post.summary}</p>
      <div className="prose max-w-full">
        {post.content.split("\n").map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>
    </div>
  );
}
