const userList = document.getElementById("userList");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

let users = [];

fetch("https://randomuser.me/api/?results=20&nat=us,dk,gb")
  .then(res => res.json())
  .then(data => {
    users = data.results.map(user => ({
      name: `${user.name.first} ${user.name.last}`,
      age: user.dob.age,
      email: user.email,
      phone: user.phone,
      picture: user.picture.medium,
      location: `${user.location.city}, ${user.location.country}`
    }));

    loading.style.display = "none";
    renderUsers(users);
  });

function renderUsers(list) {
  userList.innerHTML = "";
  list.forEach(u => {
    const card = document.createElement("div");
    card.className = "user-card";
    card.innerHTML = `
      <img src="${u.picture}" alt="${u.name}">
      <h3>${u.name}</h3>
      <p><b>Yosh:</b> ${u.age}</p>
      <p><b>Telefon:</b> ${u.phone}</p>
      <p><b>Email:</b> ${u.email}</p>
      <p><b>Manzil:</b> ${u.location}</p>
    `;
    userList.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();

  loading.style.display = "block";
  userList.innerHTML = "";

  setTimeout(() => {
    const filtered = users.filter(u =>
      u.name.toLowerCase().includes(term)
    );

    loading.style.display = "none";
    renderUsers(filtered);
  }, 1000);
});


sortSelect.addEventListener("change", () => {
  let sorted = [...users];
  const value = sortSelect.value;

  if (value === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (value === "name-desc") {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  } else if (value === "age-asc") {
    sorted.sort((a, b) => a.age - b.age);
  } else if (value === "age-desc") {
    sorted.sort((a, b) => b.age - a.age);
  }

  renderUsers(sorted);
});