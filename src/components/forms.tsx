"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveProfile } from "@/server/account-actions";
import { saveUser } from "@/server/admin-actions";
import { sendMessage } from "@/server/contact-actions";
import { savePost } from "@/server/content-actions";
import type { FormState } from "@/lib/types";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-stamp" type="submit" disabled={pending}>
      {pending ? "Saving…" : label}
    </button>
  );
}

export function ProfileForm(props: {
  name: string;
  phone: string;
  title: string;
  roomLabel: string;
  learnerName: string;
  notifyOnFile: boolean;
  parent: boolean;
}) {
  const [state, action] = useActionState(saveProfile, { error: "" } satisfies FormState);
  return (
    <form className="fields" action={action}>
      {state.error ? <p className="note-bad" role="alert">{state.error}</p> : null}
      <label>Name<input name="name" defaultValue={props.name} required /></label>
      <label>Phone<input name="phone" defaultValue={props.phone} /></label>
      <label>Title<input name="title" defaultValue={props.title} /></label>
      <label>Room<input name="roomLabel" defaultValue={props.roomLabel} /></label>
      <label>
        Learner name
        <input name="learnerName" defaultValue={props.learnerName} required={props.parent} />
      </label>
      <p className="muted">Slips appear in this folder when the learner name on the slip matches this text exactly.</p>
      <label className="check">
        <input type="checkbox" name="notifyOnFile" defaultChecked={props.notifyOnFile} />
        Notify me when SCORE_PCT files lines
      </label>
      <label>
        New password
        <input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} />
      </label>
      <Submit label="Save profile" />
    </form>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(sendMessage, { error: "" } satisfies FormState);
  return (
    <form className="fields" action={action}>
      {state.error ? <p className="note-bad" role="alert">{state.error}</p> : null}
      <label>Name<input name="name" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Subject<input name="subject" required /></label>
      <label>Message<textarea name="message" required minLength={12} /></label>
      <Submit label="Send to the desk" />
    </form>
  );
}

export function UserForm(props: {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  title?: string;
  roomLabel?: string;
  learnerName?: string;
  roleId?: string;
  active?: boolean;
  notifyOnFile?: boolean;
  roles: Array<{ id: string; name: string }>;
  staffLocked: boolean;
}) {
  const [state, action] = useActionState(saveUser, { error: "" } satisfies FormState);
  return (
    <form className="fields" action={action}>
      {props.id ? <input type="hidden" name="id" value={props.id} /> : null}
      {state.error ? <p className="note-bad" role="alert">{state.error}</p> : null}
      <label>Name<input name="name" defaultValue={props.name} required /></label>
      <label>Email<input name="email" type="email" defaultValue={props.email} required /></label>
      <label>Phone<input name="phone" defaultValue={props.phone || ""} /></label>
      <label>Title<input name="title" defaultValue={props.title || ""} /></label>
      <label>Room<input name="roomLabel" defaultValue={props.roomLabel || "Harbor Room"} /></label>
      <label>Learner name<input name="learnerName" defaultValue={props.learnerName || ""} /></label>
      <label>
        Role
        <select name="roleId" defaultValue={props.roleId} disabled={props.staffLocked}>
          {props.roles.map((role) => (
            <option key={role.id} value={role.id}>{role.name}</option>
          ))}
        </select>
      </label>
      {props.staffLocked ? <input type="hidden" name="roleId" value={props.roleId || props.roles.find((role) => role.name === "USER")?.id || ""} /> : null}
      {props.staffLocked ? <p className="muted">Staff accounts cannot edit roles. New accounts opened here stay parent accounts.</p> : null}
      <label className="check"><input type="checkbox" name="active" defaultChecked={props.active ?? true} /> Active</label>
      <label className="check"><input type="checkbox" name="notifyOnFile" defaultChecked={props.notifyOnFile ?? true} /> Notify when SCORE_PCT files</label>
      <label>
        {props.id ? "Replacement password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={props.id ? undefined : 8} />
      </label>
      <Submit label={props.id ? "Save account" : "Create account"} />
    </form>
  );
}

export function PostForm(props: {
  id?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  authorName?: string;
  published?: boolean;
}) {
  const [state, action] = useActionState(savePost, { error: "" } satisfies FormState);
  return (
    <form className="fields" action={action}>
      {props.id ? <input type="hidden" name="id" value={props.id} /> : null}
      {state.error ? <p className="note-bad" role="alert">{state.error}</p> : null}
      <label>Title<input name="title" defaultValue={props.title} required /></label>
      <label>Slug<input name="slug" defaultValue={props.slug} /></label>
      <label>Excerpt<textarea name="excerpt" defaultValue={props.excerpt} required /></label>
      <label>Essay<textarea name="content" defaultValue={props.content} required style={{ minHeight: "16rem" }} /></label>
      <label>Author<input name="authorName" defaultValue={props.authorName} required /></label>
      <label className="check"><input type="checkbox" name="published" defaultChecked={props.published} /> Published</label>
      <Submit label={props.id ? "Save essay" : "Create essay"} />
    </form>
  );
}
