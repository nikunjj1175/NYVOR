export const inputClass =
  "mt-2 min-h-11 w-full rounded-xl border border-line px-3";
export const textareaClass =
  "mt-2 min-h-32 w-full rounded-xl border border-line px-3 py-3";
export const primaryBtnClass =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-gold-strong px-6 text-sm tracking-[0.16em] text-white uppercase disabled:opacity-60";
export const ghostBtnClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-line px-4 text-sm";

export function Field({ label, hint, children }) {
  return (
    <label className="block text-sm">
      <span>{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

export function ErrorBox({ error }) {
  if (!error) return null;
  return (
    <p className="rounded-2xl border border-line bg-blush p-4 text-sm text-red-800">
      {error}
    </p>
  );
}

export function SuccessBox({ message }) {
  if (!message) return null;
  return (
    <p className="rounded-2xl border border-line bg-blush p-4 text-sm text-gold-strong">
      {message}
    </p>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <label className="flex min-h-11 items-center gap-3 text-sm">
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 accent-[var(--gold-strong)]"
      />
      {label}
    </label>
  );
}
