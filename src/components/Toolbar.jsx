
import { useEffect, useState } from "react";

export default function Toolbar({ editor }) {
  const [, update] = useState(0);

  useEffect(() => {
    if (!editor) return;

    const refresh = () => update(v => v + 1);

    editor.on("transaction", refresh);
    editor.on("selectionUpdate", refresh);

    return () => {
      editor.off("transaction", refresh);
      editor.off("selectionUpdate", refresh);
    };
  }, [editor]);

  if (!editor) return null;

  const items = [
    ["B", "Bold", () => editor.chain().focus().toggleBold().run(), "bold"],
    ["I", "Italic", () => editor.chain().focus().toggleItalic().run(), "italic"],
    ["U", "Underline", () => editor.chain().focus().toggleUnderline().run(), "underline"],
    ["H1", "Heading 1", () => editor.chain().focus().toggleHeading({ level: 1 }).run(), "h1"],
    ["H2", "Heading 2", () => editor.chain().focus().toggleHeading({ level: 2 }).run(), "h2"],
    ["•", "Bullet list", () => editor.chain().focus().toggleBulletList().run(), "bullet"],
    ["1.", "Numbered list", () => editor.chain().focus().toggleOrderedList().run(), "ordered"]
  ];

  const isActive = (key) => {
    if (key === "h1") return editor.isActive("heading", { level: 1 });
    if (key === "h2") return editor.isActive("heading", { level: 2 });
    if (key === "bullet") return editor.isActive("bulletList");
    if (key === "ordered") return editor.isActive("orderedList");
    return editor.isActive(key);
  };

  return (
    <div className="toolbar" role="toolbar">
      {items.map(([label, name, action, key]) => (
        <button
          key={key}
          type="button"
          title={name}
          aria-label={name}
          aria-pressed={isActive(key)}
          className={`tool ${key === "italic" ? "italic-tool" : ""} ${
            isActive(key) ? "active" : ""
          }`}
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => {
            action();
            update(v => v + 1);
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
