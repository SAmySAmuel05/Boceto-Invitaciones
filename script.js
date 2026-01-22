/* ==========================================
   ZONA DE CONFIGURACIÓN (EDITA AQUÍ)
   ========================================== */
    // 1. Capturamos el parámetro 'p' (persona/familia) de la URL
    const params = new URLSearchParams(window.location.search);
    const invitadoRaw = params.get('p'); // Ejemplo: "Tio_Juan"

    // 2. Lógica: Si hay nombre, lo mostramos bonito. Si no, mensaje genérico.
    let saludo = "¡Nos encantaría que nos acompañes!";
    if (invitadoRaw) {
    // Convertimos "Tio_Juan" a "Tío Juan" (quitamos guiones)
    const nombreLimpio = invitadoRaw.replace(/_/g, " ");
    saludo = `Hola ${nombreLimpio}, ¡queremos celebrar contigo!`;
    }

    // 3. Inyectamos en el HTML (Crea un <p id="saludo-personalizado"></p> en tu portada)
    const elementoSaludo = document.getElementById("saludo-personalizado");
    if(elementoSaludo) elementoSaludo.textContent = saludo;
   
    const pases = params.get('n'); // Captura el número

    if (pases) {
    // Inyecta esto cerca del botón de confirmar o en la portada
    document.getElementById("numero-pases").innerHTML = `
        <div class="border border-gold p-2 inline-block rounded">
            <span class="text-xl font-bold">${pases}</span>
            <span class="text-xs uppercase">Pases Reservados</span>
        </div>
    `;
    }
    const CONFIG = {
    tema: {
        colorPrincipal: "#0d5e3b", // <--- ¡CAMBIA ESTO Y TODO EL SITIO CAMBIA DE COLOR!
    },
    novios: {
        nombres: "Josué & Samantha",
        frase: "NOS VAMOS A CASAR",
        fechaTexto: "06 de Junio de 2026",
        fechaObjetivo: new Date("2026-06-06T14:00:00"), // Formato: AAAA-MM-DDTHH:MM:SS
    },
    historia: {
        texto: `"Un primer encuentro que quedó grabado en nuestras mentes... y ahora hemos decidido ser compañeritos de vida para amarnos por toda la eternidad."`,
        imagenFondo: "media/images/pareja3.jpeg" 
    },
    biblia: {
        cita: `"Ponme como un sello sobre tu corazón, porque el amor es tan fuerte como la muerte..."`,
        referencia: "El Cantar de los Cantares 8:6",
        imagenFondo: "media/images/biblia.jpeg"
    },
    ubicacion: {
        nombre: "Jardín Los Encinos", // Ejemplo
        direccion: "Camino real al Oyameyo 80, Ciudad de México",
        mapaUrl: "https://goo.gl/maps/TU_LINK_AQUI", // Link para abrir app
        iframeUrl: "https://www.google.com/maps/embed?pb=..." // Tu link de 'Insertar mapa' de Google
    },
    media: {
        musica: "media/music/music.mp3",
        portada: "media/images/pareja.jpeg",
        iconoPausa: "media/images/icons/boton-de-pausa.png",
        iconoPlay: "media/images/icons/jugar-buttton.png"
    },
    regalos: {
        banco: "Mercado Pago",
        clabe: "1234 5678 9012 3456",
        titular: "Nombre del Titular",
        amazonLink: "https://amazon.com.mx/wedding/..."
    },
    // AQUÍ AGREGA O QUITA EVENTOS DEL ITINERARIO
    itinerario: [
        { hora: "14:00", titulo: "Recepción", desc: "Bienvenida y coctel.", icon: "arch.png" },
        { hora: "14:30", titulo: "Ceremonia", desc: "Discurso bíblico.", icon: "bride.png" },
        { hora: "15:30", titulo: "Fotos", desc: "Sesión con invitados.", icon: "camera-flash.png" },
        { hora: "16:45", titulo: "Banquete", desc: "A disfrutar la comida.", icon: "romantic-dinner.png" },
        { hora: "19:30", titulo: "Baile", desc: "¡A la pista!", icon: "dance (1).png" },
        { hora: "22:00", titulo: "Despedida", desc: "Gracias por acompañarnos.", icon: "just-married.png" }
    ]
};

/* ==========================================
   LÓGICA DEL SISTEMA (NO TOCAR FRECUENTEMENTE)
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
    renderizarContenido();
    iniciarContador();
    configurarMusica();
    configurarScroll();
    iniciarObserver();
});

// 1. RENDERIZADOR: Llena el HTML con los datos de CONFIG
function renderizarContenido() {
    // INYECTAR COLOR DINÁMICO
    document.documentElement.style.setProperty('--color-principal', CONFIG.tema.colorPrincipal);
    // Textos Básicos
    document.getElementById("titulo-pagina").textContent = `Boda ${CONFIG.novios.nombres}`;
    document.getElementById("nombres-novios").textContent = CONFIG.novios.nombres;
    document.getElementById("frase-intro").textContent = CONFIG.novios.frase;
    document.getElementById("fecha-texto").textContent = CONFIG.novios.fechaTexto;
    
    // Historia y Biblia
    document.getElementById("texto-historia").textContent = CONFIG.historia.texto;
    document.getElementById("cita-biblica").textContent = CONFIG.biblia.cita;
    document.getElementById("ref-biblica").textContent = CONFIG.biblia.referencia;

    // Fondos (Backgrounds)
    document.getElementById("hero-bg").style.backgroundImage = `url('${CONFIG.media.portada}')`;
    document.getElementById("historia").style.backgroundImage = `url('${CONFIG.historia.imagenFondo}')`;
    document.getElementById("biblia").style.backgroundImage = `url('${CONFIG.biblia.imagenFondo}')`;

    // Ubicación
    document.getElementById("nombre-lugar").textContent = CONFIG.ubicacion.nombre;
    document.getElementById("direccion-lugar").textContent = CONFIG.ubicacion.direccion;
    document.getElementById("btn-mapa").href = CONFIG.ubicacion.mapaUrl;
    document.getElementById("mapa-iframe").src = CONFIG.ubicacion.iframeUrl;

    // Regalos
    const datosBancoHTML = `
        <p><span class="text-gold">Banco:</span> ${CONFIG.regalos.banco}</p>
        <p><span class="text-gold">Cuenta/CLABE:</span> ${CONFIG.regalos.clabe}</p>
        <p><span class="text-gold">Titular:</span> ${CONFIG.regalos.titular}</p>
    `;
    document.getElementById("datos-banco").innerHTML = datosBancoHTML;
    document.getElementById("link-amazon").href = CONFIG.regalos.amazonLink;

    // 🌟 GENERADOR DE ITINERARIO (AUTOMÁTICO)
    const contenedorItinerario = document.getElementById("contenedor-itinerario");
    let htmlItinerario = "";

    CONFIG.itinerario.forEach((evento, index) => {
        htmlItinerario += `
        <div class="relative pl-16 mb-12 hidden-anim observe group">
            <img src="media/images/icons/${evento.icon}" 
                 class="absolute left-5 top-2 w-9 h-9 icon-anim transition-all duration-500"
                 id="icon-${index}">
            
            <button class="w-full text-left itinerary-btn focus:outline-none" onclick="toggleEvento(${index})">
                <h3 class="text-xl text-white group-hover:text-gold transition-colors">${evento.titulo}</h3>
                <p class="text-sm text-gold">${evento.hora}</p>
            </button>
            
            <div id="desc-${index}" class="itinerary-content mt-2 text-gray-300 hidden text-sm border-l-2 border-gold/30 pl-4">
                <p>${evento.desc}</p>
            </div>
        </div>`;
    });
    contenedorItinerario.innerHTML = htmlItinerario;
    
    // Música source
    document.getElementById("music").src = CONFIG.media.musica;
}

// 2. LÓGICA DE INTERACCIÓN ITINERARIO
window.toggleEvento = function(index) {
    // Ocultar todos
    document.querySelectorAll(".itinerary-content").forEach(el => el.classList.add("hidden"));
    document.querySelectorAll(".icon-anim").forEach(el => el.classList.remove("active"));
    
    // Mostrar seleccionado
    document.getElementById(`desc-${index}`).classList.remove("hidden");
    document.getElementById(`icon-${index}`).classList.add("active");

    // Actualizar barra de progreso
    const total = CONFIG.itinerario.length;
    const progreso = ((index + 1) / total) * 100;
    document.getElementById("timeline-progress").style.height = `${progreso}%`;
};

// 3. CONTADOR
function iniciarContador() {
    const contenedor = document.getElementById("countdown");
    // Generamos el HTML del contador una sola vez
    contenedor.innerHTML = `
        <div><span id="dias" class="text-4xl sm:text-6xl font-bold">00</span><p class="text-xs tracking-widest">DÍAS</p></div>
        <div><span id="horas" class="text-4xl sm:text-6xl font-bold">00</span><p class="text-xs tracking-widest">HRS</p></div>
        <div><span id="min" class="text-4xl sm:text-6xl font-bold">00</span><p class="text-xs tracking-widest">MIN</p></div>
        <div><span id="seg" class="text-4xl sm:text-6xl font-bold">00</span><p class="text-xs tracking-widest">SEG</p></div>
    `;

    function actualizar() {
        const ahora = new Date();
        const diff = CONFIG.novios.fechaObjetivo - ahora;
        
        if (diff <= 0) return;

        document.getElementById("dias").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
        document.getElementById("horas").innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
        document.getElementById("min").innerText = Math.floor((diff / (1000 * 60)) % 60);
        document.getElementById("seg").innerText = Math.floor((diff / 1000) % 60);
    }
    setInterval(actualizar, 1000);
    actualizar();
}

// 4. MÚSICA (CORREGIDO)
function configurarMusica() {
    const btnStart = document.getElementById("startBtn");
    const overlay = document.getElementById("overlay");
    const audio = document.getElementById("music");
    const btnToggle = document.getElementById("music-toggle");
    const iconToggle = document.getElementById("music-icon");
    let isPlaying = false;

    // Iniciar al dar click en "Entrar"
    btnStart.addEventListener("click", () => {
        overlay.classList.add("opacity-0", "pointer-events-none");
        setTimeout(() => overlay.remove(), 800); // Eliminar del DOM
        
        audio.volume = 0.5;
        audio.play().then(() => {
            isPlaying = true;
            btnToggle.classList.remove("hidden"); // Mostrar botón flotante
        }).catch(e => console.log("Autoplay bloqueado, usuario debe interactuar"));
    });

    // Control Play/Pause flotante
    btnToggle.addEventListener("click", () => {
        if (isPlaying) {
            audio.pause();
            iconToggle.src = CONFIG.media.iconoPlay;
        } else {
            audio.play();
            iconToggle.src = CONFIG.media.iconoPausa;
        }
        isPlaying = !isPlaying;
    });
}

// 5. ANIMACIONES AL HACER SCROLL
function iniciarObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-anim");
                entry.target.classList.remove("hidden-anim");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".observe").forEach(el => observer.observe(el));
}

// 6. SMOOTH SCROLL PARA BOTONES
function configurarScroll() {
    document.querySelectorAll("[data-scroll]").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute("data-scroll");
            const target = document.querySelector(targetId);
            if(target) target.scrollIntoView({ behavior: "smooth" });
        });
    });
}