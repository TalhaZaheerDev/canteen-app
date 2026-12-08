import { useEffect, useState } from 'react';

const empty = { student: '', item: '', quantity: 1 };
const STATUSES = ['pending', 'preparing', 'ready'];

export default function App() {
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [log, setLog] = useState([]);

  // Every request goes through here, so we can show it on screen.
  async function api(method, url, body) {
    const res = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    setLog((old) => [{ method, url, status: res.status, key: crypto.randomUUID() }, ...old].slice(0, 5));
    const data = res.status === 204 ? null : await res.json().catch(() => null);
    if (!res.ok) throw new Error(data?.error || 'Cannot reach the server. Is the backend running?');
    return data;
  }

  const load = async () => setOrders(await api('GET', '/api/orders'));

  // Run an action, refresh the list, and show any error.
  async function run(action) {
    try {
      setError('');
      await action();
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load().catch((e) => setError(e.message));
  }, []);

  function reset() {
    setForm(empty);
    setEditing(null);
  }

  function submit(e) {
    e.preventDefault();
    const body = { ...form, quantity: Number(form.quantity) };
    run(async () => {
      if (editing) await api('PUT', `/api/orders/${editing}`, body);
      else await api('POST', '/api/orders', body);
      reset();
    });
  }

  const change = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <main>
      <header>
        <h1>Canteen Orders</h1>
        <p>A RESTful CRUD API built with Clean Architecture</p>
      </header>

      <form className="card" onSubmit={submit}>
        <input placeholder="Student name" value={form.student} onChange={change('student')} maxLength={50} required />
        <input placeholder="Item" value={form.item} onChange={change('item')} maxLength={50} required />
        <input type="number" aria-label="Quantity" min="1" max="20" value={form.quantity} onChange={change('quantity')} required />
        <button className="primary">{editing ? 'Save' : 'Place order'}</button>
        {editing && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      {error && <p className="error">{error}</p>}

      <section className="card">
        {orders.length === 0 && <p className="muted">No orders yet.</p>}
        {orders.map((o) => (
          <div className="row" key={o.id}>
            <div className="info">
              <strong>{o.item} × {o.quantity}</strong>
              <span className="muted">#{o.id} · {o.student}</span>
            </div>
            <select
              className={o.status}
              aria-label="Status"
              value={o.status}
              onChange={(e) => run(() => api('PUT', `/api/orders/${o.id}`, { ...o, status: e.target.value }))}
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => { setEditing(o.id); setForm(o); }}>Edit</button>
            <button onClick={() => run(async () => {
              await api('DELETE', `/api/orders/${o.id}`);
              if (editing === o.id) reset();
            })}>Delete</button>
          </div>
        ))}
      </section>

      <section className="log">
        <h2>API activity</h2>
        {log.map((l) => (
          <div key={l.key}>
            <b>{l.method}</b>
            <span>{l.url}</span>
            <em className={l.status < 400 ? 'ok' : 'bad'}>{l.status}</em>
          </div>
        ))}
      </section>
    </main>
  );
}
