const users = [
  {
    name: "Hussain",
    pic: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0",
    bio: "Always the best, striving for excellence in everything I do.",
  },
  {
    name: "Bilal",
    pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0",
    bio: "Smily man with a positive vibe who loves to spread happiness.",
  },
  {
    name: "Hamza",
    pic: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0",
    bio: "Analyst with a sharp mind, always exploring data-driven insights.",
  },
  {
    name: "Sharjeel",
    pic: "https://images.unsplash.com/photo-1599110364868-364162848518?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0",
    bio: "Creative thinker who loves turning new ideas into reality.",
  },
  {
    name: "Ayesha",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0",
    bio: "Adventurer at heart, always chasing new horizons with passion.",
  },
  {
    name: "Usman",
    pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0",
    bio: "Tech enthusiast who loves building innovative digital solutions.",
  },
  {
    name: "Sara",
    pic: "https://plus.unsplash.com/premium_photo-1669704098858-8cd103f4ac2e?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0",
    bio: "Dreamer with a creative soul and a love for storytelling.",
  },
  {
    name: "Ali",
    pic: "https://images.unsplash.com/photo-1697128299958-db954346e1fd?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0",
    bio: "Fitness lover who believes discipline is the key to success.",
  },
];

// Cache DOM references
const container = document.querySelector(".container");
const inp = document.querySelector(".search-box");

// Function to create a user card
function createUserCard({ name, pic, bio }) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${pic}" alt="${name}'s photo">
    <div class="card-content">
      <h3>${name}</h3>
      <p>${bio}</p>
    </div>
  `;
  return card;
}

// Render users
function showUsers(arr) {
  container.innerHTML = ""; // Clear previous
  const fragment = document.createDocumentFragment(); // Batch DOM updates
  arr.forEach((user) => fragment.appendChild(createUserCard(user)));
  container.appendChild(fragment);
}

// Initial render
showUsers(users);

// Debounce helper
function debounce(fn, delay = 300) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

// Search with debounce
const handleSearch = debounce((e) => {
  const search = e.target.value.toLowerCase();
  const filtered = users.filter((user) =>
    user.name.toLowerCase().startsWith(search)
  );
  if (filtered.length === 0) {
    container.innerHTML = `<p class="noUsers">No user found</p>`;
  } else {
    showUsers(filtered);
  }
}, 300);

inp.addEventListener("input", handleSearch);
