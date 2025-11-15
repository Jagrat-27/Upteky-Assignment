const API_URL = "http://localhost:5000/api";

document.getElementById("feedbackForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
    rating: document.getElementById("rating").value,
  };

  await fetch(`${API_URL}/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  loadFeedback();
  loadStats();
});

async function loadFeedback() {
  const res = await fetch(`${API_URL}/feedback`);
  const rows = await res.json();

  const tbody = document.querySelector("#feedbackTable tbody");
  tbody.innerHTML = "";

  rows.forEach((fb) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${fb.name}</td>
      <td>${fb.email}</td>
      <td>${fb.rating}</td>
      <td>${fb.message}</td>
      <td>${fb.createdAt}</td>
    `;
    tbody.appendChild(tr);
  });
}

async function loadStats() {
  const res = await fetch(`${API_URL}/stats`);
  const stats = await res.json();

  document.getElementById("stats").innerHTML = `
    <p>Total Feedbacks: <b>${stats.total}</b></p>
    <p>Average Rating: <b>${stats.avgRating?.toFixed(2)}</b></p>
    <p>Positive (4+): <b>${stats.positive}</b></p>
    <p>Negative (<3): <b>${stats.negative}</b></p>
  `;
}

loadFeedback();
loadStats();