import { FormEvent, useEffect, useState } from "react";
import { db, type ContactRecord } from "../db";

export function ContactsPage() {
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const load = () => db.contacts.orderBy("priority").toArray().then(setContacts);
  useEffect(() => {
    load();
  }, []);

  const onAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const maxP = contacts.reduce((m, c) => Math.max(m, c.priority), 0);
    await db.contacts.add({
      id: String(Date.now()),
      name: name.trim(),
      phone: phone.trim(),
      relation: "Family",
      priority: maxP + 1,
    });
    setName("");
    setPhone("");
    load();
  };

  return (
    <div className="flex flex-col flex-1 overflow-y-auto p-5 max-w-lg">
      <h1 className="text-lg font-bold">Contacts</h1>
      <p className="font-mono text-xs text-lt-faint mt-1 mb-5">SMS alert priority</p>
      <form onSubmit={onAdd} className="lt-card p-4 space-y-2 mb-4">
        <input className="w-full border border-lt-border rounded-md px-3 py-2 text-sm bg-lt-bg" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full border border-lt-border rounded-md px-3 py-2 text-sm bg-lt-bg" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <button type="submit" className="w-full rounded-md bg-lt-accent text-[#00231a] font-semibold py-2 text-sm">
          Add contact
        </button>
      </form>
      <ul className="space-y-2">
        {contacts.map((c) => (
          <li key={c.id} className="lt-card p-4 flex justify-between">
            <div>
              <p className="font-medium text-sm">{c.name}</p>
              <p className="font-mono text-xs text-lt-faint">{c.phone}</p>
            </div>
            <button type="button" className="text-xs text-lt-danger" onClick={() => db.contacts.delete(c.id).then(load)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
