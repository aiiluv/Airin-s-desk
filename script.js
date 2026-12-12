// Data list untuk masing-masing kategori
const stuffsData = {
  books: [
    {
      name: "How to kill your husband - Aghnia sofyan",
      desc: "Indonesian mystery-thriller where a detective investigates a man's fatal fall, suspects his wife Serena, and uncovers tangled dark secrets among those closest to him.",
      image: "./assets/images/book1.jpg"
    },
    {
      name: "Teka - teki rumah aneh - Uketsu",
      desc: "A Japanese mystery novel where an occult writer and an architect analyze a strange floor plan, uncovering hidden rooms and dark family secrets behind the house's layout.",
      image: "./assets/images/book2.jpg"
    },
    {
      name: "Holy mother - Akiyashi rikako",
      desc: "A psychological thriller centered on a mother who will go to extreme, unsettling lengths to protect her daughter after a brutal murder shakes their quiet town.",
      image: "./assets/images/book3.jpg"
    }
  ],
  music: [
    {
      name: "Karate kid legend",
      desc: "A martial arts story where a young kung fu prodigy moves to New York City and teams up with Mr. Han and Daniel LaRusso to compete in a major karate tournament.",
      image: "./assets/images/movie1.jpg"
    },
    {
      name: "Legally blonde",
      desc: "A fashionable sorority queen enrolls at Harvard Law School to win back her ex-boyfriend, only to discover her own legal talent and self-worth.",
      image: "./assets/images/movie2.jpg"
    },
    {
      name: "Home alone",
      desc: "An eight-year-old boy accidentally gets left behind during his family's Christmas trip and has to defend his house from two clumsy burglars using clever traps.",
      image: "./assets/images/movie3.jpg"
    },
    {
      name: "JYT - first time",
      desc: "It popped up while I was scrolling. I love Bryan's vocals, he sounds like an angel, wthhh.",
      image: "./assets/images/music1.png"
    },
    {
      name: "XG - depends",
      desc: "Never disappointed with XG!! Their new songs keep playing in my head!",
      image: "./assets/images/music2.jpg"
    },
    {
      name: "Emi choi - what if we",
      desc: "Really chill, I replay it like 3000 times a day, definitely my top 1 this year, (facts).",
      image: "./assets/images/music3.jpg"
    }
  ],
  plushie: [
    {
      name: "Shoto todoroki - MHA",
      desc: "I really love him; he's like a part of me..",
      image: "./assets/images/plushie1.jpg"
    },
    {
      name: "Creeper plushie",
      desc: "I've never played Minecraft, but this plushie is so cute, ngl..",
      image: "./assets/images/plushie2.jpg"
    },
    {
      name: "Avocado muahahahha",
      desc: "My child! I found it when I went to the mall with my friend. Love avocado, muah!",
      image: "./assets/images/plushie3.png"
    }
  ]
};

const buttons = document.querySelectorAll('.stuff-btn');
const displayBox = document.getElementById('stuff-display');

// Fungsi menampilkan list item ke dalam kotak garis putus-putus
function renderStuffList(category) {
  const items = stuffsData[category];
  if (!items) return;

  const listItemsHTML = items.map(item => `
    <li class="stuff-list-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="stuff-item-info">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
      </div>
    </li>
  `).join('');

  displayBox.innerHTML = `
    <ul class="stuff-list">
      ${listItemsHTML}
    </ul>
  `;
}

// Event listener saat salah satu dari 3 tombol diklik
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const selectedCategory = btn.getAttribute('data-category');
    renderStuffList(selectedCategory);
  });
});

// Data untuk tombol My Favorite!!
const favData = {
  fav1: {
    title: "Cute lil frog",
    desc: "Handmade by my senior in junior high! Isn't it the cutest?",
    image: "assets/icons/fav1.jpeg"
  },
  fav2: {
    title: "Mini husbyy",
    desc: "Bought it at Comifuro, and since then I can't look away.. ayayayya",
    image: "assets/icons/fav2.jpeg"
  },
  fav3: {
    title: "My treasure box",
    desc: "Full of letters, stickers, and candy wrappers (I washed them!) from my beloved friends!",
    image: "assets/icons/fav3.jpeg"
  }
};

const favButtons = document.querySelectorAll('.fav-btn');
const favModal = document.getElementById('favModal');
const favModalImg = document.getElementById('favModalImg');
const favModalTitle = document.getElementById('favModalTitle');
const favModalDesc = document.getElementById('favModalDesc');
const favModalClose = document.getElementById('favModalClose');

favButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-fav');
    const data = favData[key];
    if (!data) return;

    favModalImg.src = data.image;
    favModalImg.alt = data.title;
    favModalTitle.textContent = data.title;
    favModalDesc.textContent = data.desc;

    favModal.classList.add('show');
    favModal.setAttribute('aria-hidden', 'false');
  });
});

function closeFavModal() {
  favModal.classList.remove('show');
  favModal.setAttribute('aria-hidden', 'true');
}

favModalClose.addEventListener('click', closeFavModal);

favModal.addEventListener('click', (e) => {
  if (e.target === favModal) closeFavModal();
});