export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-[#b3261e]">
      {message}
    </p>
  );
}

export function FormBanner({ kind, message }: { kind: "success" | "error"; message: string }) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={`rounded border px-4 py-3 text-sm font-medium ${
        kind === "success" ? "border-[#1a7f4b]/40 bg-[#e8f5ee] text-[#135c37]" : "border-[#b3261e]/40 bg-[#fdecea] text-[#8a1c16]"
      }`}
    >
      {message}
    </div>
  );
}
