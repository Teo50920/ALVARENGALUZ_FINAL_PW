/* ============================================================
   APIS.JS — Todas las APIs unificadas en un solo archivo
   Proyecto TP — Luz Alvarenga
   ============================================================ */

/* ====================== CLIMA ======================= */
const API_KEY_CLIMA = "cb9de51af2f80e0f633d956f7ecb942f"; 

function normalizarTexto(texto) {
    if (!texto) return "";
    return texto.normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/\s+/g, " ")
                .trim();
}

function buscarClima() {
    let ciudad = document.getElementById("ciudad").value;
    if (!ciudad || ciudad.trim() === "") { alert("Ingresa una ciudad."); return; }

    ciudad = normalizarTexto(ciudad);

    const out = document.getElementById("resultado");
    out.innerHTML = `<div style="color:var(--muted)">Buscando clima para <strong>${ciudad}</strong>...</div>`;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(ciudad)},PY&lang=es&units=metric&appid=${API_KEY_CLIMA}`;

    fetch(url)
        .then(res => {
            if (!res.ok) {
                if (res.status === 401) throw new Error("Clave API inválida");
                throw new Error("Ciudad no encontrada");
            }
            return res.json();
        })
        .then(data => {
            out.innerHTML = `
                <div class="card">
                    <h3>${data.name || ciudad}</h3>
                    <p style="color:var(--muted)">Temperatura: <strong>${data.main.temp}°C</strong></p>
                    <p style="color:var(--muted)">Humedad: <strong>${data.main.humidity}%</strong></p>
                    <p style="color:var(--muted)">Descripción: <strong>${data.weather[0].description}</strong></p>
                </div>`;
        })
        .catch(err => {
            console.error(err);
            out.innerHTML = `<div style="color:#ffb3b3;"><strong>${err.message}</strong></div>`;
        });
}

/* ====================== PAÍSES ======================= */
function buscarPais() {
    const pais = (document.getElementById("inputPais").value || "").trim();
    if (!pais) return alert("Ingresa el nombre del país.");

    const out = document.getElementById("paisResultado");
    out.innerHTML = `<div style="color:var(--muted)">Buscando ${pais}...</div>`;

    fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(pais)}`)
        .then(res => {
            if (!res.ok) throw new Error("País no encontrado");
            return res.json();
        })
        .then(data => {
            const p = data[0];
            const bandera = p.flags?.png || "";
            const capital = Array.isArray(p.capital) ? p.capital.join(", ") : p.capital;

            out.innerHTML = `
                <div class="card">
                    <img src="${bandera}" alt="Bandera de ${p.name.common}">
                    <h3>${p.name.common}</h3>
                    <p style="color:var(--muted)">Capital: <strong>${capital}</strong></p>
                    <p style="color:var(--muted)">Población: <strong>${p.population.toLocaleString()}</strong></p>
                </div>`;
        })
        .catch(err => {
            console.error(err);
            out.innerHTML = `<div style="color:#ffb3b3;"><strong>País no encontrado.</strong></div>`;
        });
}



/* ============================================================
   FIN PRIMERA PARTE — Clima + Países 
   ============================================================ */

/* ===============================
   API: Criptomonedas (CoinGecko)
   =============================== */

async function buscarCripto() {
    const cripto = document.getElementById("buscarCripto").value.toLowerCase();
    const resultado = document.getElementById("resultadoCripto");

    if (!cripto) {
        resultado.innerHTML = `<p class="error">❌ Ingrese una criptomoneda.</p>`;
        return;
    }

    try {
        resultado.innerHTML = `<p class="cargando">⏳ Buscando...</p>`;

        const url = `https://api.coingecko.com/api/v3/coins/${cripto}`;
        const res = await fetch(url);

        if (!res.ok) {
            resultado.innerHTML = `<p class="error">❌ Criptomoneda no encontrada.</p>`;
            return;
        }

        const data = await res.json();

        const info = `
            <div class="card-cripto">
                <img src="${data.image.large}" alt="${data.name}">
                <h2>${data.name} (${data.symbol.toUpperCase()})</h2>
                <p class="precio">💲 Precio: USD ${data.market_data.current_price.usd.toLocaleString()}</p>
                <p>📈 Máximo 24h: USD ${data.market_data.high_24h.usd.toLocaleString()}</p>
                <p>📉 Mínimo 24h: USD ${data.market_data.low_24h.usd.toLocaleString()}</p>
                <p>🔄 Cambio 24h: ${data.market_data.price_change_percentage_24h.toFixed(2)}%</p>
            </div>
        `;

        resultado.innerHTML = info;

    } catch (error) {
        resultado.innerHTML = `<p class="error">⚠ Error al obtener los datos.</p>`;
    }
}

// EVENTO
document.getElementById("btnBuscarCripto")?.addEventListener("click", buscarCripto);

/* ===============================
   API: POKÉMON
   =============================== */

async function buscarPokemon() {
    const nombre = document.getElementById("pokemonNombre").value.toLowerCase();
    const div = document.getElementById("pokemonResultado");

    if (!nombre) {
        div.innerHTML = `<p class="error">❌ Debes ingresar un nombre.</p>`;
        return;
    }

    div.innerHTML = `<p class="cargando">⏳ Buscando…</p>`;

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

        if (!res.ok) {
            div.innerHTML = `<p class="error">❌ Pokémon no encontrado.</p>`;
            return;
        }

        const p = await res.json();

        div.innerHTML = `
            <div class="card-pokemon">
                <img src="${p.sprites.other['official-artwork'].front_default}" alt="${p.name}">
                <h2>${p.name.toUpperCase()}</h2>
                <p>⚡ Altura: ${p.height}</p>
                <p>💪 Peso: ${p.weight}</p>
                <p>🔥 Habilidades:</p>
                <ul>
                    ${p.abilities.map(a => `<li>${a.ability.name}</li>`).join("")}
                </ul>
            </div>
        `;
    } catch (e) {
        div.innerHTML = `<p class="error">⚠ Error al obtener datos.</p>`;
    }
}

document.getElementById("btnPokemon")?.addEventListener("click", buscarPokemon);

/* ===============================
   API: RICK & MORTY
   =============================== */

async function buscarRick() {
    const nombre = document.getElementById("rickNombre").value.toLowerCase();
    const div = document.getElementById("rickResultado");

    if (!nombre) {
        div.innerHTML = `<p class="error">❌ Escribe un nombre.</p>`;
        return;
    }

    div.innerHTML = `<p class="cargando">⏳ Buscando...</p>`;

    try {
        const res = await fetch(`https://rickandmortyapi.com/api/character/?name=${nombre}`);

        if (!res.ok) {
            div.innerHTML = `<p class="error">❌ No encontrado.</p>`;
            return;
        }

        const data = await res.json();
        const c = data.results[0];

        div.innerHTML = `
            <div class="card-rick">
                <img src="${c.image}" alt="${c.name}">
                <h2>${c.name}</h2>
                <p>🧬 Especie: ${c.species}</p>
                <p>📍 Origen: ${c.origin.name}</p>
                <p>🟢 Estado: ${c.status}</p>
            </div>
        `;
    } catch (e) {
        div.innerHTML = `<p class="error">⚠ Error al obtener datos.</p>`;
    }
}

document.getElementById("btnRick")?.addEventListener("click", buscarRick);

/* ===============================
   NOTICIAS — SISTEMA DE LIKES
   =============================== */

document.querySelectorAll(".btn-like")?.forEach(btn => {
    btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const span = document.getElementById(`like-${id}`);
        let actual = parseInt(span.textContent);
        span.textContent = actual + 1;
    });
});

// apis.js

document.addEventListener("DOMContentLoaded", () => {

  // --- FUNCIONES UTILES ---
  const updateFooterYear = (id) => {
    const yearEl = document.getElementById(id);
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  };

  // Actualiza todos los footers
  updateFooterYear("yearComentarios");
  updateFooterYear("yearNoticias");
  updateFooterYear("yearRed");

  // --- SISTEMA DE LIKES ---
  const likeButtons = document.querySelectorAll(".like-btn");

  likeButtons.forEach(btn => {
    const key = btn.dataset.key;

    // Inicializa contador desde localStorage
    const saved = localStorage.getItem(key);
    const countEl = btn.querySelector(".count");
    if (saved) countEl.textContent = saved;

    // Estado del botón
    let liked = localStorage.getItem(key + "_liked") === "true";
    btn.setAttribute("aria-pressed", liked);

    // Click del botón
    btn.addEventListener("click", () => {
      let count = parseInt(countEl.textContent);
      if (liked) {
        count--; 
        liked = false;
      } else {
        count++; 
        liked = true;
      }
      countEl.textContent = count;
      btn.setAttribute("aria-pressed", liked);

      // Guardar en localStorage
      localStorage.setItem(key, count);
      localStorage.setItem(key + "_liked", liked);
    });
  });

  // --- OPCIONAL: Animación simple al dar like ---
  likeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.add("liked");
      setTimeout(() => btn.classList.remove("liked"), 300);
    });
  });

});