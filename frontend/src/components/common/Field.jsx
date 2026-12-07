export function Field({ label, error, children, hint }) { return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}{error && <em role="alert">{error.message}</em>}</label>; }

