import { useState } from 'react'

export default function Settings({ theme, setTheme }) {
  const [form, setForm] = useState({ name: 'Alex Morgan', email: 'alex@pulse.dev', company: 'Pulse Inc.', bio: '' })
  const [notify, setNotify] = useState({ orders: true, weekly: true, marketing: false })
  const [saved, setSaved] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2200)
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Settings</h1>
          <p className="muted">Manage your profile and preferences.</p>
        </div>
      </div>

      <div className="settings">
        <form className="card reveal" style={{ '--i': 1 }} onSubmit={submit}>
          <header className="card-head"><h3>Profile</h3></header>
          <div className="form-grid">
            <label>Full name<input name="name" value={form.name} onChange={update} required /></label>
            <label>Email<input type="email" name="email" value={form.email} onChange={update} required /></label>
            <label className="span-2">Company<input name="company" value={form.company} onChange={update} /></label>
            <label className="span-2">Bio<textarea name="bio" rows="3" value={form.bio} onChange={update} placeholder="A few words about you" /></label>
          </div>
          <div className="form-actions">
            {saved && <span className="saved">✓ Saved</span>}
            <button className="btn btn-glow" type="submit">Save changes</button>
          </div>
        </form>

        <div className="stack">
          <article className="card reveal" style={{ '--i': 2 }}>
            <header className="card-head"><h3>Appearance</h3></header>
            <div className="segmented">
              {['light', 'dark'].map((t) => (
                <button key={t} className={theme === t ? 'active' : ''} onClick={() => setTheme(t)}>
                  {t[0].toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </article>

          <article className="card reveal" style={{ '--i': 3 }}>
            <header className="card-head"><h3>Notifications</h3></header>
            {[
              ['orders', 'New orders'],
              ['weekly', 'Weekly summary'],
              ['marketing', 'Product updates'],
            ].map(([key, label]) => (
              <label className="switch row" key={key}>
                {label}
                <input type="checkbox" checked={notify[key]} onChange={(e) => setNotify({ ...notify, [key]: e.target.checked })} />
                <span className="track"><span className="thumb" /></span>
              </label>
            ))}
          </article>
        </div>
      </div>
    </>
  )
}
