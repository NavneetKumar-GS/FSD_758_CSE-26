import { useEffect, useRef, useState } from "react";

// KhoyaPaya React frontend: talks to the Express API using fetch().

const CATEGORIES = ["Wallet / ID", "Electronics", "Bottle", "Stationery", "Keys", "Other"];

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export default function App() {
  const [items, setItems] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [toast, setToast] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [highlightId, setHighlightId] = useState(null);
  const [form, setForm] = useState({
    title: "",
    type: "",
    category: "",
    location: "",
    contact: "",
    description: "",
  });
  const cardRefs = useRef({});

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(""), 3200);
  }

  async function loadItems(highlight) {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (typeFilter) params.set("type", typeFilter);
    if (categoryFilter) params.set("category", categoryFilter);
    const data = await apiRequest(`/api/items?${params.toString()}`);
    setItems(data);
    if (!search && !typeFilter && !categoryFilter) setAllItems(data);
    if (highlight) setHighlightId(highlight);
  }

  // Load on start and whenever filters change (small delay while typing)
  useEffect(() => {
    const timer = setTimeout(() => {
      loadItems().catch((err) => showToast(err.message));
    }, 300);
    return () => clearTimeout(timer);
  }, [search, typeFilter, categoryFilter]);

  // Scroll to and highlight the newly created card
  useEffect(() => {
    if (!highlightId) return;
    const card = cardRefs.current[highlightId];
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    const timer = setTimeout(() => setHighlightId(null), 3000);
    return () => clearTimeout(timer);
  }, [highlightId, items]);

  function resetForm() {
    setEditingId(null);
    setForm({ title: "", type: "", category: "", location: "", contact: "", description: "" });
  }

  async function submitItem() {
    if (!form.title.trim() || !form.type || !form.location.trim() || !form.contact.trim()) {
      showToast("Please fill title, Lost/Found, location and contact.");
      return;
    }
    try {
      let saved;
      if (editingId === null) {
        saved = await apiRequest("/api/items", {
          method: "POST",
          body: JSON.stringify({ ...form, category: form.category || "Other" }),
        });
        showToast("Posted on the board!");
      } else {
        saved = await apiRequest(`/api/items/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(form),
        });
        showToast("Post updated.");
      }
      resetForm();
      setSearch("");
      setTypeFilter("");
      setCategoryFilter("");
      const data = await apiRequest("/api/items");
      setItems(data);
      setAllItems(data);
      setHighlightId(saved._id);
    } catch (err) {
      showToast(err.message);
    }
  }

  function editItem(item) {
    setEditingId(item._id);
    setForm({
      title: item.title,
      type: item.type,
      category: item.category,
      location: item.location,
      contact: item.contact,
      description: item.description,
    });
    document.getElementById("post").scrollIntoView({ behavior: "smooth" });
  }

  async function toggleResolve(item) {
    try {
      const updated = await apiRequest(`/api/items/${item._id}/resolve`, { method: "PATCH" });
      showToast(updated.resolved ? "Marked as returned to owner." : "Post reopened.");
      loadItems();
    } catch (err) {
      showToast(err.message);
    }
  }

  async function deleteItem(item) {
    if (!confirm("Delete this post from the board?")) return;
    try {
      await apiRequest(`/api/items/${item._id}`, { method: "DELETE" });
      showToast("Post deleted.");
      if (editingId === item._id) resetForm();
      loadItems();
    } catch (err) {
      showToast(err.message);
    }
  }

  const stats = {
    total: allItems.length,
    lost: allItems.filter((i) => i.type === "Lost" && !i.resolved).length,
    resolved: allItems.filter((i) => i.resolved).length,
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-inner">
          <a href="#" className="logo">KhoyaPaya<span>.</span></a>
          <div className="nav-links">
            <a href="#board">Notice Board</a>
            <a href="#post">Post an Item</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <h1>Lost something on campus? <span className="main-text">Post it here.</span></h1>
        <p className="hero-sub">
          KhoyaPaya is the college lost and found board. Post what you lost,
          post what you found, and help it reach back to its owner.
        </p>
        <div className="hero-buttons">
          <a href="#post" className="btn btn-primary">Post an Item</a>
          <a href="#board" className="btn btn-ghost">See the Board</a>
        </div>
        <div className="stats">
          <div className="stat-card">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Total Posts</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.lost}</div>
            <div className="stat-label">Lost</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.resolved}</div>
            <div className="stat-label">Returned to Owner</div>
          </div>
        </div>
      </header>

      <main className="container">
        <section id="board" className="section">
          <div className="section-head">
            <h2>Notice Board</h2>
            <p>Search by item, place or category</p>
          </div>
          <div className="filter-bar">
            <input
              type="text"
              placeholder="Search wallet, library, bottle..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="">Lost + Found</option>
              <option>Lost</option>
              <option>Found</option>
            </select>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All Categories</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="card-grid">
            {items.map((item) => (
              <article
                key={item._id}
                ref={(el) => { cardRefs.current[item._id] = el; }}
                className={
                  "card" +
                  (item.resolved ? " resolved" : "") +
                  (highlightId === item._id ? " highlight" : "")
                }
              >
                <div className="chips">
                  <span className={"chip " + (item.type === "Lost" ? "lost" : "found")}>{item.type}</span>
                  <span className="chip">{item.category}</span>
                  {item.resolved && <span className="chip done">Returned to Owner</span>}
                </div>
                <h3>{item.title}</h3>
                <p className="desc">{item.description}</p>
                <div className="meta">
                  <strong>Where:</strong> {item.location}
                  <br />
                  <strong>Contact:</strong> {item.contact}
                </div>
                <div className="card-actions">
                  <button className="small-btn resolve-btn" onClick={() => toggleResolve(item)}>
                    {item.resolved ? "Reopen" : "Mark Returned"}
                  </button>
                  <button className="small-btn" onClick={() => editItem(item)}>Edit</button>
                  <button className="small-btn delete-btn" onClick={() => deleteItem(item)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
          {items.length === 0 && (
            <p className="empty">Nothing here yet. Post the first item below.</p>
          )}
        </section>

        <section id="post" className="section">
          <div className="section-head">
            <h2>{editingId ? "Edit Post" : "Post an Item"}</h2>
            <p>Lost it or found it - put it on the board</p>
          </div>
          <div className="form-card">
            <input
              type="text"
              placeholder="Item title (e.g. Black wallet with ID card)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <div className="form-row">
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="">Lost or Found?</option>
                <option>Lost</option>
                <option>Found</option>
              </select>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="">Category</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <input
              type="text"
              placeholder="Where? (e.g. Central Library, 2nd floor)"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
            <input
              type="text"
              placeholder="Contact (phone number or where to claim)"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
            />
            <textarea
              placeholder="Any detail that helps identify it"
              rows="3"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <div className="form-buttons">
              <button type="button" className="btn btn-primary" onClick={submitItem}>
                {editingId ? "Update Post" : "Post to Board"}
              </button>
              {editingId && (
                <button type="button" className="btn btn-ghost" onClick={resetForm}>Cancel</button>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p><strong>KhoyaPaya</strong> - College Lost and Found Board</p>
        <p>Built by Navneet Kumar</p>
      </footer>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
