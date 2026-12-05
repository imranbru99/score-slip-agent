export function Flash({ saved, error }: { saved?: string; error?: string }) {
  if (saved) return <p className="note-ok" role="status">Saved on the desk.</p>;
  if (!error) return null;
  const text: Record<string, string> = {
    staff: "Staff accounts cannot edit roles or delete users.",
    confirm: "Check the confirm box before removing this record.",
    self: "You cannot delete the account you are signed in with.",
    "last-admin": "Keep at least one active admin account.",
    description: "Write a role description of at least a short sentence.",
    email: "Enter a valid support email.",
    quote: "A quote needs a name, a role, and a full sentence.",
    plan: "A plan needs a name, a price line, and a description.",
    slug: "That plan name is already on the board.",
    stamp: "A stamp needs a short label and a phrase.",
  };
  return <p className="note-bad" role="alert">{text[error] || "The desk could not save that change."}</p>;
}

export function PageHero({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  return (
    <header className="section narrow" style={{ paddingBottom: "0.4rem" }}>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </header>
  );
}

export function Stamp({ children }: { children: React.ReactNode }) {
  return <p className="stamp-mark">{children}</p>;
}
