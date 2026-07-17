import { useEffect, useState } from "react";
import { Icon } from "../components/Icons";

export default function Profile({ user, onSaveUser }) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(user.name);
  const [draftEmail, setDraftEmail] = useState(user.email);
  const [draftPhotoUrl, setDraftPhotoUrl] = useState(user.photoUrl);

  useEffect(() => {
    if (!editing) {
      setDraftName(user.name);
      setDraftEmail(user.email);
      setDraftPhotoUrl(user.photoUrl);
    }
  }, [editing, user]);

  const handleSave = () => {
    onSaveUser({
      name: draftName.trim() || user.name,
      email: draftEmail.trim() || user.email,
      photoUrl: draftPhotoUrl,
    });
    setEditing(false);
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setDraftPhotoUrl(String(reader.result));
    reader.readAsDataURL(file);
  };

  const settings = [
    ["bell", "Reminders", "Manage notification times and types"],
    ["calendar", "Week starts on", "Monday"],
    ["settings", "App preferences", "Language, appearance, and data"],
  ];
  const displayPhoto = (editing ? draftPhotoUrl : user.photoUrl) || "";

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 lg:py-12">
      <div className="mb-8">
        <p className="eyebrow mb-2">Your space</p>
        <h1 className="font-display text-4xl font-bold">Profile</h1>
      </div>
      <section className="card mb-6 overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-sage-300 via-[#cadcb4] to-[#f0cf88]" />
        <div className="px-7 pb-7">
          <div className="-mt-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex items-end gap-4">
              <div className="grid size-24 place-items-center rounded-[28px] border-4 border-white bg-[#e4aa83] text-4xl shadow-md overflow-hidden">
                {displayPhoto ? (
                  <img
                    src={displayPhoto}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  "🧑🏻‍💻"
                )}
              </div>
              <div className="pb-2">
                {editing ? (
                  <>
                    <label className="block text-sm font-semibold text-ink/70">
                      Name
                    </label>
                    <input
                      value={draftName}
                      onChange={(event) => setDraftName(event.target.value)}
                      className="mt-1 w-full rounded-2xl border border-black/10 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-sage-500 focus:ring-2 focus:ring-sage-100"
                    />
                    <label className="mt-4 block text-sm font-semibold text-ink/70">
                      Email
                    </label>
                    <input
                      value={draftEmail}
                      onChange={(event) => setDraftEmail(event.target.value)}
                      className="mt-1 w-full rounded-2xl border border-black/10 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-sage-500 focus:ring-2 focus:ring-sage-100"
                    />
                    <label className="mt-4 block text-sm font-semibold text-ink/70">
                      Profile photo
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="mt-1 w-full rounded-2xl border border-black/10 bg-white px-3 py-2 text-sm shadow-sm outline-none"
                    />
                  </>
                ) : (
                  <>
                    <h2 className="font-display text-2xl font-bold">{user.name}</h2>
                    <p className="text-xs font-semibold text-ink/40">{user.email}</p>
                  </>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <button
                onClick={() => setEditing((value) => !value)}
                className="rounded-xl border border-black/10 px-4 py-2 text-xs font-bold"
              >
                {editing ? "Cancel" : "Edit profile"}
              </button>
              {editing && (
                <button
                  onClick={handleSave}
                  className="rounded-xl bg-sage-500 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-sage-600"
                >
                  Save changes
                </button>
              )}
            </div>
          </div>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink/50">
            Building a healthier, more focused, and joyful life—one day at a
            time.
          </p>
        </div>
      </section>
      <section className="card divide-y divide-black/[.06] px-6">
        {settings.map(([icon, title, sub]) => (
          <button
            key={title}
            className="flex w-full items-center gap-4 py-5 text-left"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-sage-50 text-sage-700">
              <Icon name={icon} size={19} />
            </span>
            <span className="flex-1">
              <b className="block text-sm">{title}</b>
              <span className="text-xs font-semibold text-ink/35">{sub}</span>
            </span>
            <Icon name="arrow" size={18} className="text-ink/20" />
          </button>
        ))}
      </section>
      <button className="mt-6 flex items-center gap-3 px-3 py-2 text-sm font-bold text-coral">
        <Icon name="logout" size={19} />
        Log out
      </button>
    </div>
  );
}
