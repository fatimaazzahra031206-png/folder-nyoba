const profiles = [
  {
    img: "https://i.pravatar.cc/150?img=5",
    name: "Jessica Lee",
    role: "Blogger",
    desc: "Jessica Lee is a tech blogger and digital influencer who demystifies the latest trends in technology and innovation.",
    color: "linear-gradient(135deg, #c7d2fe, #fbcfe8)"
  },
  {
    img: "https://i.pravatar.cc/150?img=8",
    name: "Ethan Clark",
    role: "Creative",
    desc: "Ethan Clark is a multidisciplinary artist whose work spans painting, sculpture, and digital media.",
    color: "linear-gradient(135deg, #f9a8d4, #fef9c3)"
  },
  {
    img: "https://i.pravatar.cc/150?img=12",
    name: "Sophia Carter",
    role: "Designer",
    desc: "Sophia Carter creates elegant and functional designs, helping brands express their identity beautifully.",
    color: "linear-gradient(135deg, #fcd34d, #fca5a5)"
  },
  {
    img: "https://i.pravatar.cc/150?img=20",
    name: "Liam Johnson",
    role: "Developer",
    desc: "Liam Johnson builds fast, modern web experiences with a focus on accessibility and clean design.",
    color: "linear-gradient(135deg, #a5f3fc, #93c5fd)"
  },
  {
    img: "https://i.pravatar.cc/150?img=33",
    name: "Emma Brown",
    role: "Photographer",
    desc: "Emma Brown captures emotion through her lens, blending art and storytelling in every frame.",
    color: "linear-gradient(135deg, #fbcfe8, #fde68a)"
  },
  {
    img: "https://i.pravatar.cc/150?img=47",
    name: "Noah Williams",
    role: "Musician",
    desc: "Noah Williams writes soulful melodies and inspiring lyrics that connect with audiences worldwide.",
    color: "linear-gradient(135deg, #bbf7d0, #a7f3d0)"
  }
];

let current = 0;

function changeProfile() {
  const img = document.getElementById("profile-img");
  const name = document.getElementById("profile-name");
  const role = document.getElementById("profile-role");
  const desc = document.getElementById("profile-desc");
  const card = document.querySelector(".profile-card");

  // animasi fade
  card.style.opacity = 0;
  card.style.transform = "translateY(20px)";

  setTimeout(() => {
    img.src = profiles[current].img;
    name.textContent = profiles[current].name;
    role.textContent = profiles[current].role;
    desc.textContent = profiles[current].desc;
    document.body.style.background = profiles[current].color;

    card.style.opacity = 1;
    card.style.transform = "translateY(0)";
  }, 500);

  current = (current + 1) % profiles.length;
}

// mulai slideshow
setInterval(changeProfile, 4000);
