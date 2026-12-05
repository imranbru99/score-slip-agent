"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { scoreLine } from "@/lib/line";
import { saveSlip } from "@/server/slip-actions";
import type { FormState } from "@/lib/types";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-stamp" type="submit" disabled={pending}>
      {pending ? "Filing…" : label}
    </button>
  );
}

export function SlipForm({
  id = "",
  subject = "",
  learnerName = "",
  correctCount = "",
  totalCount = "",
  dayKey,
  period = "Morning paper",
  note = "",
  returnTo,
  learnerNames,
}: {
  id?: string;
  subject?: string;
  learnerName?: string;
  correctCount?: string;
  totalCount?: string;
  dayKey: string;
  period?: string;
  note?: string;
  returnTo: "desk" | "admin";
  learnerNames: string[];
}) {
  const [state, action] = useActionState(saveSlip, { error: "" } satisfies FormState);
  const [correct, setCorrect] = useState(correctCount);
  const [total, setTotal] = useState(totalCount);
  const preview = scoreLine(Number(correct), Number(total));

  return (
    <form className="fields" action={action}>
      {id ? <input type="hidden" name="id" value={id} /> : null}
      <input type="hidden" name="returnTo" value={returnTo} />
      {state.error ? <p className="note-bad" role="alert">{state.error}</p> : null}
      <label>
        Subject
        <input name="subject" defaultValue={subject} required maxLength={80} placeholder="Reading" />
      </label>
      <label>
        Learner name
        <input name="learnerName" defaultValue={learnerName} required maxLength={80} list="learner-names" placeholder="June Pell" />
      </label>
      <datalist id="learner-names">
        {learnerNames.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      <div className="grid-2">
        <label>
          Correct count
          <input name="correctCount" inputMode="numeric" value={correct} onChange={(event) => setCorrect(event.target.value)} required />
        </label>
        <label>
          Total
          <input name="totalCount" inputMode="numeric" value={total} onChange={(event) => setTotal(event.target.value)} required />
        </label>
      </div>
      <label>
        Day
        <input type="date" name="dayKey" defaultValue={dayKey} required />
      </label>
      <label>
        Period
        <input name="period" defaultValue={period} maxLength={60} />
      </label>
      <label>
        Note
        <textarea name="note" defaultValue={note} maxLength={400} />
      </label>
      <p className={preview ? "stamp-mark" : "note-wait"}>{preview || "Enter a correct count and a total to preview the line SCORE_PCT will file."}</p>
      <Submit label={id ? "Update slip" : "File this slip"} />
    </form>
  );
}
