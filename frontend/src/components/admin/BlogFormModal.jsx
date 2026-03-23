import { useState, useEffect } from "react";

export default function BlogFormModal({ open, onClose, onSave, editingBlog }) {
  const [form, setForm] = useState({
    title: "",
    imageFile: null, // ✅ NEW
    imgPreview: "",  // ✅ for preview (edit mode)
    content: {
      title: "",
      desc: "",
      points: "",
    },
  });

  // ✅ Prefill for edit
  useEffect(() => {
    if (editingBlog) {
      setForm({
        title: editingBlog.title,
        imageFile: null,
        imgPreview: editingBlog.img, // show existing image
        content: {
          ...editingBlog.content,
          points: editingBlog.content.points.join(", "),
        },
      });
    }
  }, [editingBlog]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", form.title);

    formData.append(
      "content",
      JSON.stringify({
        title: form.content.title,
        desc: form.content.desc,
        points: form.content.points.split(","),
      })
    );

    // ✅ only send image if selected
    if (form.imageFile) {
      formData.append("image", form.imageFile);
    }

    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white p-6 rounded-lg w-full max-w-lg">

        <h2 className="text-lg font-semibold mb-4">
          {editingBlog ? "Edit Blog" : "Add Blog"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">

          {/* TITLE */}
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            className="border p-2 w-full rounded"
          />

          {/* IMAGE UPLOAD */}
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setForm({
                ...form,
                imageFile: e.target.files[0],
                imgPreview: URL.createObjectURL(e.target.files[0]),
              })
            }
            className="border p-2 w-full rounded"
          />

          {/* PREVIEW */}
          {form.imgPreview && (
            <img
              src={form.imgPreview}
              alt="preview"
              className="w-full h-40 object-cover rounded"
            />
          )}

          {/* CONTENT TITLE */}
          <input
            placeholder="Content Title"
            value={form.content.title}
            onChange={(e) =>
              setForm({
                ...form,
                content: { ...form.content, title: e.target.value },
              })
            }
            className="border p-2 w-full rounded"
          />

          {/* DESCRIPTION */}
          <textarea
            placeholder="Description"
            value={form.content.desc}
            onChange={(e) =>
              setForm({
                ...form,
                content: { ...form.content, desc: e.target.value },
              })
            }
            className="border p-2 w-full rounded"
          />

          {/* POINTS */}
          <input
            placeholder="Points (comma separated)"
            value={form.content.points}
            onChange={(e) =>
              setForm({
                ...form,
                content: { ...form.content, points: e.target.value },
              })
            }
            className="border p-2 w-full rounded"
          />

          {/* ACTIONS */}
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>

            <button className="bg-[var(--color-primary)] text-white px-4 py-2 rounded">
              Save
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}