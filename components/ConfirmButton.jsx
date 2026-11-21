"use client";

/** Submit button that asks for confirmation first. */
export default function ConfirmButton({ message, className, children }) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
