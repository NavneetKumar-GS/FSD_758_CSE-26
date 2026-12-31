// KhoyaPaya frontend: talks to the Express API using fetch().

const itemGrid = document.getElementById("itemGrid");
const toast = document.getElementById("toast");

let editingId = null;
let allItems = [];

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3200);
}

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

function updateStats() {
  document.getElementById("statTotal").textContent = allItems.length;
  document.getElementById("statLost").textContent =
    allItems.filter((i) => i.type === "Lost" && !i.resolved).length;
  document.getElementById("statResolved").textContent =
    allItems.filter((i) => i.resolved).length;
}

function highlightCard(id) {
  if (typeof id !== "number") return;
  const card = itemGrid.querySelector(`[data-id="${id}"]`);
  if (!card) return;
  card.classList.add("highlight");
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => card.classList.remove("highlight"), 3000);
}

// READ + render the board
async function loadItems(highlightId) {
  const search = document.getElementById("searchInput").value.trim();
  const type = document.getElementById("typeFilter").value;
  const category = document.getElementById("categoryFilter").value;
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (type) params.set("type", type);
  if (category) params.set("category", category);

  const items = await apiRequest(`/api/items?${params.toString()}`);
  if (!search && !type && !category) allItems = items;
  updateStats();

  itemGrid.innerHTML = "";
  document.getElementById("itemEmpty").classList.toggle("hidden", items.length > 0);

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card" + (item.resolved ? " resolved" : "");
    card.dataset.id = item.id;
    card.innerHTML = `
      <div class="chips">
        <span class="chip ${item.type === "Lost" ? "lost" : "found"}">${escapeHtml(item.type)}</span>
        <span class="chip">${escapeHtml(item.category)}</span>
        ${item.resolved ? '<span class="chip done">Returned to Owner</span>' : ""}
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <p class="desc">${escapeHtml(item.description)}</p>
      <div class="meta">
        <strong>Where:</strong> ${escapeHtml(item.location)}<br>
        <strong>Contact:</strong> ${escapeHtml(item.contact)}
      </div>
      <div class="card-actions">
        <button class="small-btn resolve-btn" onclick="toggleResolve(${item.id})">${item.resolved ? "Reopen" : "Mark Returned"}</button>
        <button class="small-btn" onclick="editItem(${item.id})">Edit</button>
        <button class="small-btn delete-btn" onclick="deleteItem(${item.id})">Delete</button>
      </div>
    `;
    itemGrid.appendChild(card);
  });
  highlightCard(highlightId);
}

// CREATE / UPDATE
async function submitItem() {
  const data = {
    title: document.getElementById("itemTitle").value.trim(),
    type: document.getElementById("itemType").value,
    category: document.getElementById("itemCategory").value || "Other",
    location: document.getElementById("itemLocation").value.trim(),
    contact: document.getElementById("itemContact").value.trim(),
    description: document.getElementById("itemDescription").value.trim(),
  };
  if (!data.title || !data.type || !data.location || !data.contact) {
    showToast("Please fill title, Lost/Found, location and contact.");
    return;
  }
  try {
    let saved;
    if (editingId === null) {
      saved = await apiRequest("/api/items", {
        method: "POST",
        body: JSON.stringify(data),
      });
      showToast("Posted on the board!");
    } else {
      saved = await apiRequest(`/api/items/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
      showToast("Post updated.");
    }
    resetForm();
    document.getElementById("searchInput").value = "";
    document.getElementById("typeFilter").value = "";
    document.getElementById("categoryFilter").value = "";
    await loadItems(saved.id);
  } catch (err) {
    showToast(err.message);
  }
}

function editItem(id) {
  const item = allItems.find((i) => i.id === id);
  if (!item) return;
  editingId = id;
  document.getElementById("itemTitle").value = item.title;
  document.getElementById("itemType").value = item.type;
  document.getElementById("itemCategory").value = item.category;
  document.getElementById("itemLocation").value = item.location;
  document.getElementById("itemContact").value = item.contact;
  document.getElementById("itemDescription").value = item.description;
  document.getElementById("formTitle").textContent = "Edit Post";
  document.getElementById("submitBtn").textContent = "Update Post";
  document.getElementById("cancelBtn").classList.remove("hidden");
  document.getElementById("post").scrollIntoView({ behavior: "smooth" });
}

async function toggleResolve(id) {
  try {
    const item = await apiRequest(`/api/items/${id}/resolve`, { method: "PATCH" });
    showToast(item.resolved ? "Marked as returned to owner." : "Post reopened.");
    loadItems();
  } catch (err) {
    showToast(err.message);
  }
}

async function deleteItem(id) {
  if (!confirm("Delete this post from the board?")) return;
  try {
    await apiRequest(`/api/items/${id}`, { method: "DELETE" });
    showToast("Post deleted.");
    if (editingId === id) resetForm();
    loadItems();
  } catch (err) {
    showToast(err.message);
  }
}

function resetForm() {
  editingId = null;
  ["itemTitle", "itemType", "itemCategory", "itemLocation", "itemContact", "itemDescription"]
    .forEach((id) => { document.getElementById(id).value = ""; });
  document.getElementById("formTitle").textContent = "Post an Item";
  document.getElementById("submitBtn").textContent = "Post to Board";
  document.getElementById("cancelBtn").classList.add("hidden");
}

document.getElementById("submitBtn").addEventListener("click", submitItem);
document.getElementById("cancelBtn").addEventListener("click", resetForm);
document.getElementById("itemForm").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.tagName !== "TEXTAREA") submitItem();
});

// Live filters
function debounce(fn, delay = 350) {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(fn, delay);
  };
}

document.getElementById("searchInput").addEventListener("input", debounce(() => loadItems()));
document.getElementById("typeFilter").addEventListener("change", () => loadItems());
document.getElementById("categoryFilter").addEventListener("change", () => loadItems());

loadItems().catch((err) => showToast(err.message));
