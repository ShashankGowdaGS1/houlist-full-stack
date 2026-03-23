import { useEffect, useState } from "react";
import { Plus, FileText, Pencil, Trash2 } from "lucide-react";
import BlogFormModal from "./BlogFormModal";

export default function BlogSection() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);

  // ✅ FETCH BLOGS
  const fetchBlogs = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/blogs");
      const data = await res.json();
      setBlogs(data);
    } catch (err) {
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // ✅ DELETE BLOG
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/blogs/${id}`, {
        method: "DELETE",
      });
      fetchBlogs();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // ✅ ADD + EDIT BLOG (UPDATED FOR FORM DATA)
  const handleSave = async (formData) => {
    try {
      if (editingBlog) {
        // UPDATE
        await fetch(`http://localhost:5000/api/blogs/${editingBlog._id}`, {
          method: "PUT",
          body: formData, // ✅ NO headers
        });
      } else {
        // CREATE
        await fetch("http://localhost:5000/api/blogs", {
          method: "POST",
          body: formData, // ✅ NO headers
        });
      }

      setModalOpen(false);
      setEditingBlog(null);
      fetchBlogs();
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Manage Blog
        </h2>

        <button
          onClick={() => {
            setEditingBlog(null);
            setModalOpen(true);
          }}
          className="
            flex items-center gap-2
            bg-[var(--color-primary)] text-white
            px-4 py-2 rounded-[var(--radius-sm)]
            hover:opacity-90 transition
          "
        >
          <Plus size={18} />
          Add Blog Post
        </button>
      </div>

      {/* CONTAINER */}
      <div className="
        bg-white
        rounded-[var(--radius-md)]
        shadow-[var(--shadow-card)]
        p-6
      ">

        {/* LOADING */}
        {loading ? (
          <p className="text-center text-gray-500 py-10">
            Loading blogs...
          </p>
        ) : blogs.length === 0 ? (

          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center py-16 text-center">

            <div className="
              w-14 h-14 flex items-center justify-center
              bg-[var(--color-primary-light)]/10
              rounded-full mb-4
            ">
              <FileText className="text-[var(--color-primary)]" />
            </div>

            <h3 className="text-lg font-medium mb-1">
              No blog posts yet
            </h3>

            <p className="text-sm text-gray-500 mb-4">
              Start writing your first blog post
            </p>

            <button
              onClick={() => {
                setEditingBlog(null);
                setModalOpen(true);
              }}
              className="
                bg-[var(--color-secondary)] text-white
                px-4 py-2 rounded-[var(--radius-sm)]
                hover:opacity-90 transition
              "
            >
              Create First Blog
            </button>
          </div>

        ) : (

          /* BLOG LIST */
          <div className="space-y-4">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="
                  flex items-center justify-between
                  p-4 rounded-lg border border-[var(--color-border)]
                  hover:shadow-[var(--shadow-soft)]
                  transition
                "
              >
                {/* LEFT */}
                <div className="flex items-center gap-4">

                  {/* ✅ IMAGE PREVIEW */}
                  {blog.img && (
                    <img
                      src={blog.img}
                      alt="blog"
                      className="w-16 h-16 object-cover rounded"
                    />
                  )}

                  <div>
                    <h3 className="font-semibold">
                      {blog.title}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex items-center gap-3">

                  {/* EDIT */}
                  <button
                    onClick={() => {
                      setEditingBlog(blog);
                      setModalOpen(true);
                    }}
                    className="
                      p-2 rounded-md bg-blue-50 text-blue-600
                      hover:bg-blue-100 transition
                    "
                  >
                    <Pencil size={16} />
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="
                      p-2 rounded-md bg-red-50 text-red-600
                      hover:bg-red-100 transition
                    "
                  >
                    <Trash2 size={16} />
                  </button>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* MODAL */}
      <BlogFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        editingBlog={editingBlog}
      />
    </div>
  );
}