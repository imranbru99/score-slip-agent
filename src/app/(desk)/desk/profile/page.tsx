import { Flash } from "@/components/bits";
import { ProfileForm } from "@/components/forms";
import { requireUser } from "@/server/session";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div className="narrow">
      <p className="kicker">Profile</p>
      <h1>{user.name}</h1>
      <p className="muted">{user.email} · {user.role}</p>
      <Flash saved={query.saved} />
      <ProfileForm
        name={user.name}
        phone={user.phone}
        title={user.title}
        roomLabel={user.roomLabel}
        learnerName={user.learnerName}
        notifyOnFile={user.notifyOnFile}
        parent={user.role === "USER"}
      />
    </div>
  );
}
