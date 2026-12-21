const GIFTS_DATA = {
  1: {
    title: "Un ramo de buenos deseos",
    desc: "Tarjeta digital ilustrada con un ramo de flores y una dedicatoria de Año Nuevo para enviar a alguien especial.",
    rainImg: "cascanueces.png"
  },
  2: {
    title: "Los doce deseos del reino",
    desc: "Tarjeta imprimible con ornamentos navideños para escribir tus doce deseos de Año Nuevo.",
    rainImg: "casita.png"
  },
  3: {
    title: "Un año entre flores",
    desc: "Calendario digital 2027.",
    rainImg: "bow.png",
    link: "https://drive.google.com/file/d/1hsZ44VPCWCKdV69HR9GR8WMx8-ayfDGN/view?usp=drivesdk&fbclid=PAT01DUAWVPIFleHRuA2FlbQIxMABwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp53HOZRT1H1c5VJ-1A0LTMht2U_NzShjDlopkdGSuQYWxlPz9Jz0vUT7bByZ_aem_cvz8Wf6AxXQyaM2Kg_i-Cg",
    linkText: "Abrir calendario 2027"
  },
  4: {
    title: "Envío gratis",
    desc: "Disfruta de envío sin costo en tu próximo pedido.",
    rainImg: "esfera.png"
  },
  5: {
    title: "Regalo de cumpleaños",
    desc: "Un arreglo floral el día de tu cumpleaños.",
    rainImg: "tree.png"
  },
  6: {
    title: "Acceso Real",
    desc: "Acceso anticipado a las colecciones de San Valentín, Día de las Madres y Flores Amarillas.",
    rainImg: "corona.png"
  },
  7: {
    title: "$50 extra de regalo",
    desc: "En producto: paga $500 y recibe $550 en producto.",
    rainImg: "snowman.png"
  },
  8: {
    title: "Acceso exclusivo",
    desc: "Acceso exclusivo al lanzamiento de la membresía de Duquesa.",
    rainImg: "guante.png"
  },
  9: {
    title: "Kit de cuidado floral",
    desc: "Kit de cuidado floral de regalo en la compra que elijas.",
    rainImg: "galleta.png"
  },
  10: {
    title: "La magia de compartir",
    desc: "3x2 en cualquier taller de Duquesa que elijas durante 2027.",
    rainImg: "santa.png"
  },
  11: {
    title: "Stickers de Duquesa",
    desc: "Stickers de regalo en cualquier compra que elijas durante 2027.",
    rainImg: "cup.png"
  },
  12: {
    title: "50% de descuento",
    desc: "En la segunda flor individual seleccionada. Válido durante todo 2027.",
    rainImg: "mistletoe.png"
  }
};

const DOORS_CONFIG = [
  // Nivel 3 (Superior): Puertas 1, 2, 3
  { number: 1, top: 26.8, left: 16.0, width: 9.2, height: 11.2 },
  { number: 2, top: 26.8, left: 45.4, width: 9.2, height: 11.2 },
  { number: 3, top: 26.8, left: 74.8, width: 9.2, height: 11.2 },

  // Nivel 2 (Medio): Puertas 4, 5, 6
  { number: 4, top: 44.5, left: 16.0, width: 9.2, height: 11.2 },
  { number: 5, top: 44.5, left: 45.4, width: 9.2, height: 11.2 },
  { number: 6, top: 44.5, left: 74.8, width: 9.2, height: 11.2 },

  // Nivel 1 (Inferior): Puertas 7, 8, 9
  { number: 7, top: 62.2, left: 16.0, width: 9.2, height: 11.2 },
  { number: 8, top: 62.2, left: 45.4, width: 9.2, height: 11.2 },
  { number: 9, top: 62.2, left: 74.8, width: 9.2, height: 11.2 },

  // Planta Baja: Puertas 10, 11 (doble central), 12
  { number: 10, top: 82.0, left: 11.2, width: 13.0, height: 13.5 },
  { number: 11, top: 80.5, left: 41.2, width: 17.6, height: 15.0 },
  { number: 12, top: 82.0, left: 75.8, width: 13.0, height: 13.5 }
];

const doorsLayer = document.getElementById('doorsLayer');
const overlay = document.getElementById('envelopeOverlay');
const doorTitle = document.getElementById('doorTitle');
const giftTitle = document.getElementById('giftTitle');
const giftDesc = document.getElementById('giftDesc');
const closeModalBtn = document.getElementById('closeModalBtn');
const giftRainContainer = document.getElementById('giftRainContainer');
const giftLink = document.getElementById('giftLink');

DOORS_CONFIG.forEach((door) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'door-hotspot';
  btn.style.top = `${door.top}%`;
  btn.style.left = `${door.left}%`;
  btn.style.width = `${door.width}%`;
  btn.style.height = `${door.height}%`;
  btn.setAttribute('aria-label', `Abrir puerta número ${door.number}`);
  btn.innerHTML = `<span class="sr-only">${door.number}</span>`;

  btn.addEventListener('click', () => openDoor(door.number));
  doorsLayer.appendChild(btn);
});

// --- Lluvia de imágenes detrás del sobre ---
function startGiftRain(imageSrc) {
  if (!giftRainContainer || !imageSrc) return;
  giftRainContainer.innerHTML = '';

  const itemsCount = 18; // cantidad de figuras cayendo
  for (let i = 0; i < itemsCount; i++) {
    const img = document.createElement('img');
    img.src = imageSrc;
    img.alt = '';
    img.className = 'falling-item';

    const size = Math.random() * 28 + 30; // entre 30px y 58px de ancho
    const startLeft = Math.random() * 100;
    const duration = Math.random() * 5 + 6; // entre 6s y 11s
    const delay = Math.random() * -10; // para que ya haya imágenes en pantalla al abrir
    const drift = (Math.random() - 0.5) * 70; // balanceo lateral
    const spin = (Math.random() - 0.5) * 40; // ligera inclinación
    const opacity = Math.random() * 0.3 + 0.6;

    img.style.width = `${size}px`;
    img.style.left = `${startLeft}%`;
    img.style.opacity = opacity;
    img.style.animationDuration = `${duration}s`;
    img.style.animationDelay = `${delay}s`;
    img.style.setProperty('--drift', `${drift}px`);
    img.style.setProperty('--spin', `${spin}deg`);

    giftRainContainer.appendChild(img);
  }
}

function stopGiftRain() {
  if (!giftRainContainer) return;
  giftRainContainer.innerHTML = '';
}

// --- Efecto máquina de escribir (solo en la descripción) ---
let typingTimeouts = [];

function clearTyping() {
  typingTimeouts.forEach((id) => clearTimeout(id));
  typingTimeouts = [];
  giftDesc.classList.remove('typing-cursor');
}

function typeText(element, text, speed, onComplete) {
  element.textContent = "";
  element.classList.add('typing-cursor');
  let index = 0;

  function step() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      const id = setTimeout(step, speed);
      typingTimeouts.push(id);
    } else {
      element.classList.remove('typing-cursor');
      if (onComplete) onComplete();
    }
  }

  step();
}

function openDoor(dayNumber) {
  const gift = GIFTS_DATA[dayNumber];
  clearTyping();

  doorTitle.textContent = "Navidad Duquesa 2026";
  giftTitle.textContent = gift ? gift.title : "";
  giftDesc.textContent = "";

  // Mostrar enlace solo si el regalo tiene uno
  if (gift && gift.link) {
    giftLink.href = gift.link;
    giftLink.textContent = gift.linkText || "Ver regalo";
    giftLink.hidden = false;
  } else {
    giftLink.hidden = true;
    giftLink.href = "#";
  }

  startGiftRain(gift ? gift.rainImg : "cascanueces.png");

  document.body.classList.add('modal-open');
  overlay.classList.add('active');

  if (!gift) return;

  const startId = setTimeout(() => {
    typeText(giftDesc, gift.desc, 22);
  }, 300);
  typingTimeouts.push(startId);
}

function closeDoor() {
  clearTyping();
  document.body.classList.remove('modal-open');
  overlay.classList.remove('active');

  setTimeout(() => {
    if (!overlay.classList.contains('active')) {
      stopGiftRain();
    }
  }, 400);
}

closeModalBtn.addEventListener('click', closeDoor);

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeDoor();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('active')) {
    closeDoor();
  }
});

// --- Generar copos de nieve de la vista principal ---
const snowContainer = document.getElementById('snowContainer');

if (snowContainer) {
  const snowflakesCount = 55;

  for (let i = 0; i < snowflakesCount; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';

    const size = Math.random() * 5 + 3;
    const startLeft = Math.random() * 100;
    const duration = Math.random() * 6 + 6;
    const delay = Math.random() * -12;
    const drift = (Math.random() - 0.5) * 60;
    const opacity = Math.random() * 0.45 + 0.5;

    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${startLeft}%`;
    flake.style.opacity = opacity;
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;
    flake.style.setProperty('--drift', `${drift}px`);

    snowContainer.appendChild(flake);
  }
}