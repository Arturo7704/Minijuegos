// Lista completa de tus 10 minijuegos y sus recompensas
const juegos = [
  { id: 1, nombre: "1. Adivina la Canción", tipo: "Audio grabado" },
  { id: 2, nombre: "2. Memoria", tipo: "Foto IA (viaje)" },
  { id: 3, nombre: "3. Rompecabeza", tipo: "Foto IA (boda)" },
  { id: 4, nombre: "4. Rasca y Gana", tipo: "Foto IA (familia)" },
  { id: 5, nombre: "5. Botón Escurridizo", tipo: "Audio grabado" },
  { id: 6, nombre: "6. Atrapa Objetos", tipo: "Audio grabado" },
  { id: 7, nombre: "7. Trivia Relación", tipo: "Audio grabado" },
  { id: 8, nombre: "8. Sopa de Letras", tipo: "Vale 4 Palabras" },
  { id: 9, nombre: "9. Wordle", tipo: "Foto IA" },
  { id: 10, nombre: "10. El Candado", tipo: "Foto IA" }
];

// Recuperar el progreso guardado
let progreso = JSON.parse(localStorage.getItem('progreso_cita')) || [];

function renderMenu() {
  const menu = document.getElementById('menu-juegos');
  menu.innerHTML = '';

  juegos.forEach(juego => {
    const completado = progreso.includes(juego.id);
    const card = document.createElement('div');
    card.className = `game-card ${completado ? 'unlocked' : ''}`;
    card.innerHTML = `
      <div><strong>${juego.nombre}</strong></div>
      <div class="status">${completado ? '✅ Desbloqueado' : '🔒 Bloqueado'}</div>
    `;
    card.onclick = () => abrirJuego(juego.id);
    menu.appendChild(card);
  });

  if (progreso.length === juegos.length) {
    document.getElementById('pantalla-carta').style.display = 'block';
  }
}

// --- VARIABLES GLOBALES DEL JUEGO DE MEMORIA ---
let cartasGiradas = [];
let parejasEncontradas = 0;
let bloqueado = false;

// Tus 6 imágenes de destinos
const imagenesLugares = [
  'londres.jpg', 
  'NY.jpg', 
  'roma.jpg', 
  'paris.jpg', 
  'caribe.jpg', 
  'norte.png'
];
// --- LÓGICA DEL ROMPECABEZAS (RETO 3) ---
let estadoPuzzle = [];
// Mezcla inicial (100% resoluble y no muy difícil)
const mezclaInicial = [3, 1, 2, 6, 4, 5, 0, 7, 8]; 
// 8 es la pieza vacía


// Abrir el modal según el ID del juego
function abrirJuego(id) {
  const modal = document.getElementById('modal-juego');
  const modalBody = document.getElementById('modal-body');
  
  if (id === 1) {
    const yaCompletado = progreso.includes(1);
    
    modalBody.innerHTML = `
      <h2>🎵 Reto 1: Adivina la Canción</h2>
      <p>Escucha este fragmento de 3 segundos y adivina el título:</p>

      <!-- Reproductor del fragmento de Oasis -->
      <audio id="audio-oasis" src="audios/oasis-wonderwall.m4a"></audio>

      <button class="btn" style="margin-bottom: 15px;" onclick="reproducirTresSegundos()">
        ▶️ Escuchar 3 segundos
      </button>

      <div class="opciones-container" style="display: flex; flex-direction: column; gap: 10px;">
        <button class="btn btn-no" onclick="comprobarRespuesta1(false)">A) Coldplay - Yellow</button>
        <button class="btn btn-no" onclick="comprobarRespuesta1(true)">B) Oasis - Wonderwall</button>
        <button class="btn btn-no" onclick="comprobarRespuesta1(false)">C) Blur - Song 2</button>
        <button class="btn btn-no" onclick="comprobarRespuesta1(false)">D) The Beatles - Hey Jude</button>
      </div>

      <!-- Recompensa: Tu Audio -->
      <div id="recompensa-juego-1" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>🎉 ¡Correcto! Es Wonderwall</h3>
        <p>Aquí tienes mi mensaje para ti:</p>

        <!-- Tu audio grabado -->
        <audio controls src="audios/audio-juego1.mp3" style="width: 100%; margin: 10px 0;"></audio>
        
        <button class="btn" onclick="completarYGuardar(1)">
          ${yaCompletado ? 'Cerrar' : 'Guardar en el Historial'}
        </button>
      </div>
    `;
    
    modal.style.display = 'flex';
  }else if (id === 2) {
    const yaCompletado = progreso.includes(2);
    
    // Duplicar y mezclar las 6 imágenes (12 cartas en total)
    const mazo = [...imagenesLugares, ...imagenesLugares].sort(() => Math.random() - 0.5);
    parejasEncontradas = yaCompletado ? 6 : 0;
    cartasGiradas = [];
    bloqueado = false;

    modalBody.innerHTML = `
      <h2>🗺️ Reto 2: Encuentra las Parejas</h2>
      <p>Empareja nuestros próximos destinos:</p>

      <div class="memory-grid" id="memory-board">
        ${mazo.map((imgName, idx) => `
          <div class="memory-card" data-img="${imgName}" onclick="girarCarta(this)">
            ❓
          </div>
        `).join('')}
      </div>

      <!-- Recompensa: Foto IA recorriendo el mundo -->
      <div id="recompensa-juego-2" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>🎉 ¡Parejas completadas!</h3>
        <p>Por que quiero recorrer todo el mundo con el amor de mi vida.</p>

        <!-- Foto final IA -->
        <img src="imagenes/foto-viaje.png" alt="Recorriendo el mundo" class="img-recompensa">

        <br>
        <button class="btn" onclick="completarYGuardar(2)">
          ${yaCompletado ? 'Cerrar' : 'Guardar en el Historial'}
        </button>
      </div>
    `;

    modal.style.display = 'flex';
  }
  else if (id === 3) {
    const yaCompletado = progreso.includes(4);
    
    modalBody.innerHTML = `
      <h2>🧩 Reto 4: Construyendo el Futuro</h2>
      <p>Ordena las piezas para descubrir la imagen:</p>

      <!-- Contenedor del Rompecabezas -->
      <div id="puzzle-board" class="puzzle-grid" style="display: ${yaCompletado ? 'none' : 'grid'};"></div>

      <!-- Recompensa: Foto de boda y vale -->
      <div id="recompensa-juego-4" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>🎉 ¡Qué guapos!</h3>
        <p>Por que gracias a ti quiero casarme y hacer el recorrido de mi vida junto a ti.</p>

        <!-- Foto final IA -->
        <img src="imagenes/foto-boda.png" alt="Nuestra Boda" class="img-recompensa">
        
        

        <br>
        <button class="btn" onclick="completarYGuardar(4)">
          ${yaCompletado ? 'Cerrar' : 'Guardar en el Historial'}
        </button>
      </div>
    `;

    modal.style.display = 'flex';

    if (!yaCompletado) {
      setTimeout(iniciarPuzzle, 100);
    }
  }else if (id === 4) {
    const yaCompletado = progreso.includes(3);
    
    modalBody.innerHTML = `
      <h2>🎨 Reto 3: Nuestro Futuro</h2>
      <p>Rasca la pintura con el dedo para descubrir qué hay debajo:</p>

      <!-- Contenedor del Rasca y Gana -->
      <div id="scratch-container" style="position: relative; width: 280px; height: 280px; margin: 20px auto; border-radius: 16px; overflow: hidden; box-shadow: var(--shadow-soft); display: ${yaCompletado ? 'none' : 'block'};">
        
        <!-- La foto real que está debajo -->
        <img src="imagenes/foto-hijos.png" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none;">
        
        <!-- La capa gris/rosa que se rasca -->
        <canvas id="scratch-canvas" width="280" height="280" style="position: absolute; top: 0; left: 0; z-index: 10; touch-action: none; cursor: crosshair;"></canvas>
      </div>

      <!-- Recompensa: Se muestra al rascar más del 60% -->
      <div id="recompensa-juego-3" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>🎉 ¡Descubierto!</h3>
        <p>Por que te considero parte de mi familia y a la vez quiero crear una contigo. </p>

        <!-- Foto final IA en grande -->
        <img src="imagenes/foto-hijos.png" alt="Nuestro futuro" class="img-recompensa">

        <br>
        <button class="btn" onclick="completarYGuardar(3)">
          ${yaCompletado ? 'Cerrar' : 'Guardar en el Historial'}
        </button>
      </div>
    `;

    modal.style.display = 'flex';

    // Iniciar el sistema de rascar solo si no se ha completado
    if (!yaCompletado) {
      setTimeout(iniciarRascaYGana, 100); // Pequeño retraso para que el HTML cargue
    }
  }else if (id === 5) {
    const yaCompletado = progreso.includes(5);
    
    modalBody.innerHTML = `
      <h2>🏃💨 Reto 5: Atrápame si puedes</h2>
      <p>Demuestra tus reflejos. ¡Toca el botón escurridizo 5 veces!</p>

      <!-- Contenedor donde el botón se moverá -->
      <div id="catch-container" style="position: relative; width: 100%; height: 300px; background: var(--pink-light); border-radius: 12px; overflow: hidden; display: ${yaCompletado ? 'none' : 'block'}; border: 1px solid var(--border-color);">
        
        <button id="boton-fugitivo" class="btn" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); padding: 10px 20px; transition: transform 0.1s;">
          ¡Atrápame! (0/5)
        </button>

      </div>

      <!-- Recompensa: Tu Audio -->
      <div id="recompensa-juego-5" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>Pensaba que se te daria peor jajajajaja.</h3>
        <p>Si que has sido rapida si al igual que graciosa...</p>

        <!-- Tu audio grabado para el reto 5 -->
        <audio controls src="audios/audio-juego5.mp3" style="width: 100%; margin: 15px 0; outline: none; border-radius: 30px;"></audio>

        <br>
        <button class="btn" onclick="completarYGuardar(5)">
          ${yaCompletado ? 'Cerrar' : 'Guardar en el Historial'}
        </button>
      </div>
    `;

    modal.style.display = 'flex';

    if (!yaCompletado) {
      // Iniciamos el motor del botón fugitivo
      setTimeout(iniciarBotonFugitivo, 100);
    }
  }else if (id === 6) {
    const yaCompletado = progreso.includes(6);
    
    modalBody.innerHTML = `
      <h2>🧺 Reto 6: Lluvia de Amor</h2>
      <p>Desliza la cesta con el dedo y atrapa 10 corazones.</p>

      <!-- Pantalla del juego Arcade -->
      <div id="game-container-6" style="position: relative; width: 100%; height: 320px; background: var(--pink-light); border-radius: 12px; overflow: hidden; display: ${yaCompletado ? 'none' : 'block'}; border: 1px solid var(--border-color); touch-action: none;">
        
        <!-- Marcador de puntuación -->
        <div id="score-display" style="position: absolute; top: 10px; right: 15px; font-weight: bold; font-size: 1.2rem; color: var(--accent-color); z-index: 10;">0 / 10</div>
        
        <!-- La cesta -->
        <div id="basket" style="position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); font-size: 2.5rem; width: 50px; text-align: center; z-index: 10;">🧺</div>
        
      </div>

      <!-- Recompensa: Tu Audio -->
      <div id="recompensa-juego-6" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>🎉 ¡Cesta llena!</h3>
        <p>¡Eres buenísima atrapando! Aquí tienes otra razón más:</p>

        <!-- Tu audio grabado para el reto 6 -->
        <audio controls src="audios/audio-juego6.mp3" style="width: 100%; margin: 15px 0; outline: none; border-radius: 30px;"></audio>

        <br>
        <button class="btn" onclick="completarYGuardar(6)">
          ${yaCompletado ? 'Cerrar' : 'Guardar en el Historial'}
        </button>
      </div>
    `;

    modal.style.display = 'flex';

    if (!yaCompletado) {
      setTimeout(iniciarJuegoAtrapar, 100);
    }
  }else if (id === 7) {
    const yaCompletado = progreso.includes(7);
    
    modalBody.innerHTML = `
      <h2>🤔 Reto 7: Nuestro Trivial</h2>
      <p>Demuestra tu memoria histórica. Acierta las 3 para ganar:</p>

      <!-- Contenedor de las preguntas -->
      <div id="trivia-container" style="display: ${yaCompletado ? 'none' : 'block'};">
        
        <!-- Pregunta 1 -->
        <div id="preg-1" style="display: flex; flex-direction: column; gap: 10px;">
          <p style="font-weight: 600; font-size: 1.1rem; color: var(--accent-color);">1. ¿Cuándo nos conocimos por primera vez?</p>
          <button class="btn btn-no" onclick="responderTrivia(1, false)">A) 4 de abril</button>
          <button class="btn btn-no" onclick="responderTrivia(1, false)">B) 6 de abril</button>
          <button class="btn btn-no" onclick="responderTrivia(1, true)">C) 5 de abril</button>
        </div>

        <!-- Pregunta 2 -->
        <div id="preg-2" style="display: none; flex-direction: column; gap: 10px;">
          <p style="font-weight: 600; font-size: 1.1rem; color: var(--accent-color);">2. ¿Qué dirías que es lo que más nos representa estando juntos?</p>
          <button class="btn btn-no" onclick="responderTrivia(2, false)">A) Aburrimiento y falsedad</button>
          <button class="btn btn-no" onclick="responderTrivia(2, true)">B) Las risas, los abrazos y los perdones</button>
          <button class="btn btn-no" onclick="responderTrivia(2, false)">C) Sarcasmo y cocinar</button>
        </div>

        <!-- Pregunta 3 -->
        <div id="preg-3" style="display: none; flex-direction: column; gap: 10px;">
          <p style="font-weight: 600; font-size: 1.1rem; color: var(--accent-color);">3. ¿Cómo solemos vacilarnos el uno al otro al principio?</p>
          <button class="btn btn-no" onclick="responderTrivia(3, true)">A) "Aaa pero que te pensabaas que yo... tu.."</button>
          <button class="btn btn-no" onclick="responderTrivia(3, false)">B) "Me caes muy mal enserio"</button>
          <button class="btn btn-no" onclick="responderTrivia(3, false)">C) "Eres demasiado feo/a"</button>
        </div>

      </div>

      <!-- Recompensa: Tu Audio -->
      <div id="recompensa-juego-7" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>Veo que nos conoces bien </h3>
        <p>Nos conoces bien pero sabias este por que...</p>

        <!-- Tu audio grabado para el reto 7 -->
        <audio controls src="audios/audio-juego7.mp3" style="width: 100%; margin: 15px 0; outline: none; border-radius: 30px;"></audio>

        <br>
        <button class="btn" onclick="completarYGuardar(7)">
          ${yaCompletado ? 'Cerrar' : 'Guardar en el Historial'}
        </button>
      </div>
    `;

    modal.style.display = 'flex';
  }else if (id === 8) {
    const yaCompletado = progreso.includes(8);
    
    modalBody.innerHTML = `
      <h2>🔍 Reto 8: Sopa de Letras</h2>
      <p>Toca las letras para formar nuestros 4 pilares:</p>

      <!-- Lista de palabras a buscar -->
      <div id="word-list" style="display: ${yaCompletado ? 'none' : 'flex'}; justify-content: center; gap: 10px; flex-wrap: wrap; margin-bottom: 15px; font-weight: 600; color: var(--text-muted); font-size: 0.9rem;">
        <span id="word-CONFIANZA">CONFIANZA</span>
        <span id="word-ILUSION">ILUSIÓN</span>
        <span id="word-SEGURIDAD">SEGURIDAD</span>
        <span id="word-RESPETO">RESPETO</span>
      </div>

      <!-- Cuadrícula de la sopa de letras (10x10) -->
      <div id="soup-grid" style="display: ${yaCompletado ? 'none' : 'grid'}; grid-template-columns: repeat(10, 1fr); gap: 2px; max-width: 320px; margin: 0 auto; background: var(--pink-light); padding: 6px; border-radius: 12px; border: 1px solid var(--border-color);">
        <!-- Las letras se inyectan con JS -->
      </div>
      
      <button id="btn-limpiar" class="btn btn-no" style="margin-top: 15px; display: ${yaCompletado ? 'none' : 'inline-block'};" onclick="limpiarSeleccion()">Limpiar selección</button>

      <!-- Recompensa: Tu Audio -->
      <div id="recompensa-juego-8" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>🎉 ¡Pilares encontrados!</h3>
        <p>Estas palabras no están elegidas al azar. Escucha por qué:</p>

        <!-- Tu audio grabado para el reto 8 -->
        <audio controls src="audios/audio-juego8.mp3" style="width: 100%; margin: 15px 0; outline: none; border-radius: 30px;"></audio>

        <br>
        <button class="btn" style="margin-top: 15px;" onclick="completarYGuardar(8)">
          ${yaCompletado ? 'Cerrar' : 'Guardar en el Historial'}
        </button>
      </div>
    `;

    modal.style.display = 'flex';

    if (!yaCompletado) {
      setTimeout(iniciarSopaDeLetras, 100);
    }
  }else if (id === 9) {
    const yaCompletado = progreso.includes(9);
    
    modalBody.innerHTML = `
      <h2>🔤 Reto 9: El Ahorcado</h2>
      <p>Adivina la palabra oculta. Tienes 6 intentos:</p>

      <!-- Pantalla del juego -->
      <div id="juego-ahorcado-container" style="display: ${yaCompletado ? 'none' : 'block'};">
        
        <!-- Vidas (Corazones) -->
        <div id="vidas-ahorcado" style="font-size: 1.5rem; margin-bottom: 10px;">❤️❤️❤️❤️❤️❤️</div>
        
        <!-- Palabra con huecos -->
        <div id="palabra-ahorcado" style="font-size: 2rem; letter-spacing: 8px; font-weight: bold; margin-bottom: 20px; color: var(--accent-color);">
          _ _ _ _ _ _ _
        </div>
        
        <!-- Teclado Virtual (Se inyecta con JS) -->
        <div id="teclado-ahorcado" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; max-width: 320px; margin: 0 auto;">
        </div>

      </div>

      <!-- Recompensa: Tu Audio -->
      <div id="recompensa-juego-9" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>🎉 ¡Exacto: VALORAR!</h3>
        <p>Una palabra clave para nosotros. Escucha esto:</p>

        <!-- Tu audio grabado para el reto 9 -->
        <audio controls src="audios/audio-juego9.mp3" style="width: 100%; margin: 15px 0; outline: none; border-radius: 30px;"></audio>

        <br>
        <button class="btn" style="margin-top: 15px;" onclick="completarYGuardar(9)">
          ${yaCompletado ? 'Cerrar' : 'Guardar en el Historial'}
        </button>
      </div>
    `;

    modal.style.display = 'flex';

    if (!yaCompletado) {
      setTimeout(iniciarAhorcado, 100);
    }
  }else if (id === 10) {
    const yaCompletado = progreso.includes(10);
    
    modalBody.innerHTML = `
      <h2>🔒 Reto 10: El Candado Final</h2>
      <p>Para abrir la caja fuerte, resuelve este acertijo de ingeniería (formato DDMMAAAA):</p>

      <!-- El Acertijo -->
      <div style="background: var(--pink-light); padding: 15px; border-radius: 12px; text-align: left; margin-bottom: 20px; border: 1px solid var(--border-color); font-size: 0.95rem;">
        <p style="margin: 5px 0;"><strong>DD =</strong> Decimal del binario <code>10100</code></p>
        <p style="margin: 5px 0;"><strong>MM =</strong> Resultado de 2³ (añade un 0 delante)</p>
        <p style="margin: 5px 0;"><strong>AAAA =</strong> Decimal del hexadecimal <code>7EA</code></p>
      </div>

      <!-- Pantalla del Candado -->
      <div id="candado-container" style="display: ${yaCompletado ? 'none' : 'block'};">
        <input type="number" id="input-candado" placeholder="Escribe los 8 números..." style="width: 80%; padding: 15px; font-size: 1.5rem; text-align: center; border-radius: 12px; border: 2px solid var(--border-color); outline: none; margin-bottom: 15px; letter-spacing: 5px;">
        <br>
        <button class="btn" onclick="comprobarCandado()">Desbloquear 🔓</button>
      </div>

      <!-- Recompensa Final -->
      <div id="recompensa-juego-10" style="display: ${yaCompletado ? 'block' : 'none'}; margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 15px;">
        <h3>🎉 ¡CÓDIGO ACEPTADO!</h3>
        <p>Has desbloqueado el último recuerdo y algo más...</p>

        <!-- Tu Foto IA del reto 10 -->
        <img src="imagenes/foto-ia10.jpg" style="width: 100%; max-width: 300px; border-radius: 12px; margin: 15px 0; box-shadow: var(--shadow-soft);">

        <br>
        <button class="btn" style="background: #10b981; margin-top: 15px; transform: scale(1.05);" onclick="completarYGuardarFinal(10)">
          Continuar a la sorpresa final ✨
        </button>
      </div>
    `;

    modal.style.display = 'flex';
  }
 else {
    alert(`El minijuego ${id} lo programaremos a continuación.`);
  }
}




//JUEGO 1 LOGICA Y FUNCIONES
// Lógica para reproducir solo 3 segundos
function reproducirTresSegundos() {
  const audio = document.getElementById('audio-oasis');
  if (!audio) return;
  audio.currentTime = 0;
  audio.play();

  setTimeout(() => {
    audio.pause();
  }, 5000);
}

// Comprobar la respuesta seleccionada
function comprobarRespuesta1(esCorrecta) {
  if (esCorrecta) {
    document.getElementById('recompensa-juego-1').style.display = 'block';
  } else {
    alert("❌ ¡Casi! Escucha los 3 segundos de nuevo e inténtalo otra vez.");
  }
}

// Guardar progreso y cerrar modal
function completarYGuardar(id) {
  if (!progreso.includes(id)) {
    progreso.push(id);
    localStorage.setItem('progreso_cita', JSON.stringify(progreso));
    renderMenu();
  }
  cerrarModal();
}

function cerrarModal() {
  document.getElementById('modal-juego').style.display = 'none';
}

function escapar() {
  const btnNo = document.getElementById('btn-no');
  btnNo.style.position = 'absolute';
  btnNo.style.top = Math.random() * (window.innerHeight - 50) + 'px';
  btnNo.style.left = Math.random() * (window.innerWidth - 100) + 'px';
}

function responderSi() {
  alert("¡Saber que dirías que sí me hace la persona más feliz! ❤️ Cita confirmada.");
}



// JUEGO 2 LOGICA Y FUNCIONES
// Lógica de interactividad del Memograma con imágenes
function girarCarta(carta) {
  if (bloqueado || carta.classList.contains('flipped') || carta.classList.contains('matched')) return;

  const imagenSrc = carta.dataset.img;
  
  // Al girar, inyectamos la imagen con estilos para que encaje perfecto
  carta.innerHTML = `<img src="imagenes/${imagenSrc}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px; pointer-events: none;">`;
  carta.classList.add('flipped');
  cartasGiradas.push(carta);

  if (cartasGiradas.length === 2) {
    bloqueado = true;
    const [carta1, carta2] = cartasGiradas;

    if (carta1.dataset.img === carta2.dataset.img) {
      // Coincidencia: Dejamos las cartas descubiertas
      carta1.classList.add('matched');
      carta2.classList.add('matched');
      parejasEncontradas++;
      cartasGiradas = [];
      bloqueado = false;

      if (parejasEncontradas === 6) {
        setTimeout(() => {
          document.getElementById('memory-board').style.display = 'none';
          document.getElementById('recompensa-juego-2').style.display = 'block';
        }, 600);
      }
    } else {
      // No coinciden: volver a ocultar tras 0.8s
      setTimeout(() => {
        carta1.innerHTML = '❓';
        carta2.innerHTML = '❓';
        carta1.classList.remove('flipped');
        carta2.classList.remove('flipped');
        cartasGiradas = [];
        bloqueado = false;
      }, 800);
    }
  }
}



//JUEGO 3 FUNCIONES Y LOGICA 
function iniciarPuzzle() {
  estadoPuzzle = [...mezclaInicial];
  renderPuzzle();
}

function renderPuzzle() {
  const tablero = document.getElementById('puzzle-board');
  if (!tablero) return;
  tablero.innerHTML = '';
  
  estadoPuzzle.forEach((pos, index) => {
    const pieza = document.createElement('div');
    pieza.className = 'puzzle-tile';
    
    if (pos === 8) {
      pieza.classList.add('empty');
    } else {
      // Calcular qué parte de la imagen mostrar en esta pieza
      const fila = Math.floor(pos / 3);
      const col = pos % 3;
      // 100px es el tamaño de cada pieza (300px / 3)
      pieza.style.backgroundPosition = `-${col * 100}px -${fila * 100}px`;
    }

    pieza.onclick = () => moverPieza(index);
    tablero.appendChild(pieza);
  });
}

function moverPieza(index) {
  const indexVacio = estadoPuzzle.indexOf(8);
  
  // Comprobar si la pieza tocada está al lado del hueco vacío
  const esAdyacente = [index - 1, index + 1, index - 3, index + 3].includes(indexVacio);
  const mismaFila = Math.floor(index / 3) === Math.floor(indexVacio / 3);
  const mismaColumna = index % 3 === indexVacio % 3;

  if (esAdyacente && (mismaFila || mismaColumna)) {
    // Intercambiar piezas
    estadoPuzzle[indexVacio] = estadoPuzzle[index];
    estadoPuzzle[index] = 8;
    
    renderPuzzle();
    comprobarPuzzleResuelto();
  }
}

function comprobarPuzzleResuelto() {
  // Comprobar si cada pieza está en su posición original (0, 1, 2, 3...)
  const resuelto = estadoPuzzle.every((val, index) => val === index);
  if (resuelto) {
    setTimeout(() => {
      document.getElementById('puzzle-board').style.display = 'none';
      document.getElementById('recompensa-juego-4').style.display = 'block';
    }, 300);
  }
}




//JUEGO 4 FUNCIONES Y LOGICA
function iniciarRascaYGana() {
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Pintar la capa superior de color rosa pastel
  ctx.fillStyle = '#fbcfe8'; 
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Escribir un texto para invitar a rascar
  ctx.font = '700 24px Playfair Display';
  ctx.fillStyle = '#f43f5e';
  ctx.textAlign = 'center';
  ctx.fillText('Rasca aquí ✨', canvas.width / 2, canvas.height / 2);

  let isDrawing = false;

  // Obtener posición exacta del ratón o el dedo
  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  // Borrar el área por la que pasa el dedo
  function rascar(e) {
    if (!isDrawing) return;
    e.preventDefault(); // Evita que la pantalla haga scroll en el móvil
    const pos = getPos(e);
    
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 25, 0, 2 * Math.PI); // Tamaño de la "moneda" que rasca
    ctx.fill();
  }

  // Comprobar si ha borrado más del 60%
  function comprobarGanador() {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) transparent++;
    }
    
    const porcentaje = (transparent / (pixels.length / 4)) * 100;
    
    if (porcentaje > 50) { // Si borra la mitad, gana
      document.getElementById('scratch-container').style.display = 'none';
      document.getElementById('recompensa-juego-3').style.display = 'block';
    }
  }

  // Eventos para móvil (Touch) y ordenador (Mouse)
  canvas.addEventListener('mousedown', (e) => { isDrawing = true; rascar(e); });
  canvas.addEventListener('mousemove', rascar);
  canvas.addEventListener('mouseup', () => { isDrawing = false; comprobarGanador(); });

  canvas.addEventListener('touchstart', (e) => { isDrawing = true; rascar(e); }, { passive: false });
  canvas.addEventListener('touchmove', rascar, { passive: false });
  canvas.addEventListener('touchend', () => { isDrawing = false; comprobarGanador(); });
}



// JUEGO 5 FUNCIONES Y LOGICA
function iniciarBotonFugitivo() {
  const btnFugitivo = document.getElementById('boton-fugitivo');
  const container = document.getElementById('catch-container');
  if (!btnFugitivo || !container) return;

  let toques = 0;
  const totalToques = 5;

  const moverBoton = (e) => {
    e.preventDefault(); // Evita que la pantalla haga un "zoom" o scroll raro en móvil
    toques++;
    
    // Si llega a 5, ganamos
    if (toques >= totalToques) {
      container.style.display = 'none';
      document.getElementById('recompensa-juego-5').style.display = 'block';
      return;
    }

    // Actualiza el texto del botón
    btnFugitivo.innerText = `¡Atrápame! (${toques}/${totalToques})`;

    // Calculamos el espacio disponible restando el tamaño del botón
    const maxX = container.clientWidth - btnFugitivo.clientWidth;
    const maxY = container.clientHeight - btnFugitivo.clientHeight;

    // Generamos coordenadas aleatorias
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // Movemos el botón a la nueva posición
    btnFugitivo.style.left = `${randomX}px`;
    btnFugitivo.style.top = `${randomY}px`;
    btnFugitivo.style.transform = 'translate(0, 0)'; // Quitamos el centrado inicial
  };

  // 'touchstart' es la clave para que funcione instantáneo en móvil
  btnFugitivo.addEventListener('touchstart', moverBoton, { passive: false });
  // 'mousedown' lo dejamos por si tú lo quieres probar ahora en el ordenador
  btnFugitivo.addEventListener('mousedown', moverBoton);
}




//JUEGO 6 FUNCIONES Y LOGICA
function iniciarJuegoAtrapar() {
  const container = document.getElementById('game-container-6');
  const basket = document.getElementById('basket');
  const scoreDisplay = document.getElementById('score-display');
  if (!container || !basket) return;

  let score = 0;
  const target = 10;
  let isPlaying = true;
  let spawnInterval;

  // Función para mover la cesta con el dedo
  const moverCesta = (e) => {
    if (!isPlaying) return;
    e.preventDefault(); // Evita que la pantalla se mueva
    
    // Calcula dónde está el dedo respecto a la pantalla del juego
    let clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let rect = container.getBoundingClientRect();
    let x = clientX - rect.left;
    
    // Limitar para que la cesta no se salga por los bordes
    let basketWidth = basket.offsetWidth;
    if (x < basketWidth / 2) x = basketWidth / 2;
    if (x > rect.width - basketWidth / 2) x = rect.width - basketWidth / 2;
    
    basket.style.left = x + 'px';
  };

  container.addEventListener('touchmove', moverCesta, { passive: false });
  container.addEventListener('mousemove', moverCesta);

  // Crear un corazón que cae
  const crearCorazon = () => {
    if (!isPlaying) return;
    

    // --- NUEVO CÓDIGO CON FOTOS ---
    const obj = document.createElement('div');
    
    // Pon aquí los nombres de las fotos que vayas a usar (guárdalas en la carpeta imagenes/)
    const fotosQueCaen = ['foto-cara1.jpeg', 'foto-cara2.jpeg', 'foto-cara3.jpeg']; 
    const fotoElegida = fotosQueCaen[Math.floor(Math.random() * fotosQueCaen.length)];
    
    // Inyectamos la imagen: le damos 45x45 píxeles, forma circular y un bordecito
    obj.innerHTML = `<img src="imagenes/${fotoElegida}" style="width: 45px; height: 45px; object-fit: cover; border-radius: 50%; border: 2px solid var(--accent-color); box-shadow: 0 4px 8px rgba(0,0,0,0.1); pointer-events: none;">`;
    
    obj.style.position = 'absolute';
    obj.style.top = '-50px'; // Empieza fuera de la pantalla por arriba para que la caída sea suave
    // ------------------------------
    
    let rect = container.getBoundingClientRect();
    let randomX = Math.floor(Math.random() * (rect.width - 30));
    obj.style.left = randomX + 'px';
    
    container.appendChild(obj);
    
    // Caída libre del corazón (Gravity)
    let y = 0;
    let caida = setInterval(() => {
      if (!isPlaying) {
        clearInterval(caida);
        return;
      }
      y += 3.5; // Velocidad de caída
      obj.style.top = y + 'px';
      
      // Hitbox: Cajas de colisión (Hit detection)
      let basketRect = basket.getBoundingClientRect();
      let objRect = obj.getBoundingClientRect();
      let containerRect = container.getBoundingClientRect();
      
      // Si el corazón toca la cesta
      if (
        objRect.bottom >= basketRect.top &&
        objRect.top <= basketRect.bottom &&
        objRect.right >= basketRect.left &&
        objRect.left <= basketRect.right
      ) {
        clearInterval(caida);
        obj.remove();
        score++;
        scoreDisplay.innerText = `${score} / ${target}`;
        
        // ¿Ganó?
        if (score >= target) {
          isPlaying = false;
          clearInterval(spawnInterval);
          setTimeout(() => {
            container.style.display = 'none';
            document.getElementById('recompensa-juego-6').style.display = 'block';
          }, 300);
        }
      } 
      // Si el corazón cae fuera (falla)
      else if (objRect.top > containerRect.bottom) {
        clearInterval(caida);
        obj.remove();
      }
    }, 20); // FPS de la caída
  };

  // Cada 800ms aparece un nuevo corazón
  spawnInterval = setInterval(crearCorazon, 800);
}





//JUEGO 7 FUNCIONES Y LOGICA
// --- LÓGICA DEL TRIVIAL (RETO 7) ---
function responderTrivia(numPregunta, esCorrecta) {
  if (!esCorrecta) {
    alert("❌ ¡Uy! Esa no es... Haz memoria e inténtalo otra vez.");
    return; // Detiene la función para que no avance
  }
  
  // Si es correcta, ocultamos la pregunta actual
  document.getElementById(`preg-${numPregunta}`).style.display = 'none';
  
  // Si no es la última pregunta, mostramos la siguiente
  if (numPregunta < 3) {
    document.getElementById(`preg-${numPregunta + 1}`).style.display = 'flex';
  } 
  // Si es la última (la 3), mostramos el audio de recompensa
  else {
    document.getElementById('recompensa-juego-7').style.display = 'block';
  }
}




//JUEGO 8 FUNCIONES Y LOGICA 
// --- LÓGICA DE LA SOPA DE LETRAS (RETO 8) ACTUALIZADA ---

// 1. Cuadrícula de letras ampliada a 10x10 (100 letras)
const letrasSopa = [
  'P','L','M','Q','W','E','R','T','Y','S', // Fila 0
  'C','O','N','F','I','A','N','Z','A','E', // Fila 1 (CONFIANZA horizontal)
  'A','S','D','F','G','H','J','K','L','G', // Fila 2
  'Z','X','C','V','B','N','M','Q','W','U', // Fila 3
  'R','E','S','P','E','T','O','P','L','R', // Fila 4 (RESPETO horizontal)
  'K','J','H','G','F','D','S','A','M','I', // Fila 5
  'N','B','V','C','X','Z','Q','W','E','D', // Fila 6
  'R','T','I','L','U','S','I','O','N','A', // Fila 7 (ILUSION horizontal)
  'Y','U','I','O','P','A','S','D','F','D', // Fila 8
  'G','H','J','K','L','Z','X','C','V','B'  // Fila 9 
  // SEGURIDAD está en vertical en la última columna (derecha del todo)
];

// 2. Posiciones matemáticas de tus 4 palabras en el tablero de 100 casillas
const palabrasObjetivo = {
  'CONFIANZA': [10, 11, 12, 13, 14, 15, 16, 17, 18],
  'SEGURIDAD': [9, 19, 29, 39, 49, 59, 69, 79, 89],
  'RESPETO': [40, 41, 42, 43, 44, 45, 46],
  'ILUSION': [72, 73, 74, 75, 76, 77, 78]
};

let letrasSeleccionadas = [];
let palabrasEncontradas = 0;

function iniciarSopaDeLetras() {
  const grid = document.getElementById('soup-grid');
  if (!grid) return;
  grid.innerHTML = '';
  letrasSeleccionadas = [];
  palabrasEncontradas = 0;

  letrasSopa.forEach((letra, index) => {
    const tile = document.createElement('div');
    tile.innerText = letra;
    tile.dataset.index = index;
    // Estilos adaptados para que quepan 10 columnas
    tile.style.aspectRatio = '1';
    tile.style.display = 'flex';
    tile.style.alignItems = 'center';
    tile.style.justifyContent = 'center';
    tile.style.background = '#ffffff';
    tile.style.borderRadius = '4px';
    tile.style.fontWeight = 'bold';
    tile.style.fontSize = '0.9rem';
    tile.style.cursor = 'pointer';
    tile.style.transition = 'all 0.2s';
    tile.style.userSelect = 'none';

    tile.onclick = () => tocarLetra(tile, index);
    grid.appendChild(tile);
  });
}

function tocarLetra(tile, index) {
  if (tile.classList.contains('found')) return;

  if (letrasSeleccionadas.includes(index)) {
    letrasSeleccionadas = letrasSeleccionadas.filter(i => i !== index);
    tile.style.background = '#ffffff';
    tile.style.color = 'var(--text-primary)';
  } else {
    letrasSeleccionadas.push(index);
    tile.style.background = 'var(--accent-soft)';
    tile.style.color = 'var(--accent-color)';
  }

  comprobarPalabra();
}

function limpiarSeleccion() {
  const grid = document.getElementById('soup-grid');
  letrasSeleccionadas.forEach(index => {
    const tile = grid.children[index];
    if (!tile.classList.contains('found')) {
      tile.style.background = '#ffffff';
      tile.style.color = 'var(--text-primary)';
    }
  });
  letrasSeleccionadas = [];
}

function comprobarPalabra() {
  const seleccion = [...letrasSeleccionadas].sort((a, b) => a - b);
  
  for (const [palabra, indices] of Object.entries(palabrasObjetivo)) {
    if (JSON.stringify(seleccion) === JSON.stringify(indices)) {
      
      const grid = document.getElementById('soup-grid');
      indices.forEach(idx => {
        const tile = grid.children[idx];
        tile.classList.add('found');
        tile.style.background = 'var(--accent-color)';
        tile.style.color = '#ffffff';
      });

      const palabraUI = document.getElementById(`word-${palabra}`);
      if(palabraUI) {
        palabraUI.style.textDecoration = 'line-through';
        palabraUI.style.color = 'var(--accent-color)';
      }

      letrasSeleccionadas = []; 
      palabrasEncontradas++;

      if (palabrasEncontradas === 4) {
        setTimeout(() => {
          document.getElementById('word-list').style.display = 'none';
          document.getElementById('soup-grid').style.display = 'none';
          document.getElementById('btn-limpiar').style.display = 'none';
          document.getElementById('recompensa-juego-8').style.display = 'block';
        }, 800);
      }
      break; 
    }
  }
}









// JUEGO 9 FUNCIONES Y LOGICA 
// --- LÓGICA DEL AHORCADO (RETO 9) ---
const palabraOculta = "VALORAR";
let letrasAdivinadas = [];
let vidasAhorcado = 6;

function iniciarAhorcado() {
  letrasAdivinadas = [];
  vidasAhorcado = 6;
  actualizarVidasAhorcado();
  renderPalabraAhorcado();
  renderTecladoAhorcado();
}

function renderPalabraAhorcado() {
  const contenedor = document.getElementById('palabra-ahorcado');
  if (!contenedor) return;

  let mostrar = "";
  let ganaste = true;

  for (let letra of palabraOculta) {
    if (letrasAdivinadas.includes(letra)) {
      mostrar += letra + " ";
    } else {
      mostrar += "_ ";
      ganaste = false; // Si hay algún hueco, todavía no ha ganado
    }
  }

  contenedor.innerText = mostrar.trim();

  // Si no quedan huecos, ¡gana!
  if (ganaste) {
    setTimeout(() => {
      document.getElementById('juego-ahorcado-container').style.display = 'none';
      document.getElementById('recompensa-juego-9').style.display = 'block';
    }, 400);
  }
}

function renderTecladoAhorcado() {
  const teclado = document.getElementById('teclado-ahorcado');
  if (!teclado) return;
  teclado.innerHTML = '';

  const alfabeto = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split('');

  alfabeto.forEach(letra => {
    const btn = document.createElement('button');
    btn.innerText = letra;
    
    // Estilos de las teclas
    btn.style.width = '38px';
    btn.style.height = '42px';
    btn.style.borderRadius = '8px';
    btn.style.border = '1px solid var(--border-color)';
    btn.style.background = '#ffffff';
    btn.style.color = 'var(--text-primary)';
    btn.style.fontWeight = 'bold';
    btn.style.fontSize = '1.1rem';
    btn.style.cursor = 'pointer';
    btn.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';

    // Si ya tocó esta letra
    if (letrasAdivinadas.includes(letra)) {
      btn.style.pointerEvents = 'none';
      if (palabraOculta.includes(letra)) {
        btn.style.background = 'var(--accent-soft)'; // Acierto (rosa claro)
        btn.style.color = 'var(--accent-color)';
        btn.style.borderColor = 'var(--accent-color)';
      } else {
        btn.style.background = '#e2e8f0'; // Fallo (gris)
        btn.style.color = '#94a3b8';
        btn.style.opacity = '0.6';
      }
    } else {
      btn.onclick = () => presionarLetraAhorcado(letra);
    }

    teclado.appendChild(btn);
  });
}

function presionarLetraAhorcado(letra) {
  if (letrasAdivinadas.includes(letra) || vidasAhorcado <= 0) return;

  letrasAdivinadas.push(letra);

  // Si falla, resta una vida
  if (!palabraOculta.includes(letra)) {
    vidasAhorcado--;
    actualizarVidasAhorcado();
  }

  // Refresca la pantalla
  renderTecladoAhorcado();
  renderPalabraAhorcado();

  // Si pierde todas las vidas
  if (vidasAhorcado <= 0) {
    setTimeout(() => {
      alert("❌ ¡Te has quedado sin corazones! Volviendo a empezar...");
      iniciarAhorcado(); // Reinicia el juego automáticamente
    }, 400);
  }
}

function actualizarVidasAhorcado() {
  const contenedorVidas = document.getElementById('vidas-ahorcado');
  if (contenedorVidas) {
    // Pinta corazones rojos para vidas restantes y corazones negros/rotos para vidas perdidas
    contenedorVidas.innerText = '❤️'.repeat(vidasAhorcado) + '🖤'.repeat(6 - vidasAhorcado);
  }
}




//JUEGO 10 FUNCIONES Y LOGICA
// --- LÓGICA DEL CANDADO FINAL (RETO 10) ---
function comprobarCandado() {
  const input = document.getElementById('input-candado').value;
  
  // Comprobamos si el código introducido es exactamente 20082026
  if (input === "20082026") {
    document.getElementById('candado-container').style.display = 'none';
    document.getElementById('recompensa-juego-10').style.display = 'block';
  } else {
    alert("❌ Contraseña incorrecta. ¡Repasa tus cálculos, ingeniera!");
  }
}

// Esta función cierra el último juego y muestra la PREGUNTA FINAL
function completarYGuardarFinal(id) {
  if (!progreso.includes(id)) {
    progreso.push(id);
    localStorage.setItem('progreso_cita', JSON.stringify(progreso));
  }
  
  // Cerramos el modal
  document.getElementById('modal-juego').style.display = 'none';
  
  // Refrescamos el menú (para que el reto 10 salga en verde)
  renderMenu();
  
  // Hacemos scroll suave hacia abajo del todo, donde está la gran pregunta
  setTimeout(() => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  }, 300);
}





// --- LÓGICA DEL GRAN FINAL ---

// Pasa de la pantalla de la carta a la pregunta
function mostrarPreguntaFinal() {
  document.getElementById('pantalla-carta').style.display = 'none';
  document.getElementById('pregunta-final').style.display = 'block';
}

function responderSi() {
  alert("¡Saber que dirías que sí me hace el hombre más feliz del mundo! ❤️");
}

// Broma táctil para el botón "No"
let toquesBotonNo = 0;
const btnNo = document.getElementById('btn-no');
const btnSi = document.getElementById('btn-si');

const frasesNo = [
  "¿Seguro? 🤔", 
  "Ese no es...", 
  "El dedo te resbala", 
  "Botón bloqueado 🚫", 
  "¡Dale al verde!"
];

function bromaBotonNo(e) {
  e.preventDefault(); // Evita que el móvil haga un clic normal
  toquesBotonNo++;

  // Cambiar el texto del botón "No"
  btnNo.innerText = frasesNo[toquesBotonNo % frasesNo.length];

  // Matemáticas graciosas: El SÍ crece, el NO encoge
  let escalaSi = 1 + (toquesBotonNo * 0.3); // Crece un 30% cada toque
  let escalaNo = 1 - (toquesBotonNo * 0.2); // Encoge un 20% cada toque

  btnSi.style.transform = `scale(${escalaSi})`;

  // Si se hace demasiado pequeño, lo desaparecemos para obligarla a dar al SÍ
  if (escalaNo <= 0.2) {
    btnNo.style.display = 'none';
  } else {
    btnNo.style.transform = `scale(${escalaNo})`;
  }
}

// Asignamos el evento táctil (para móvil) y de clic (para ordenador)
if (btnNo) {
  btnNo.addEventListener('touchstart', bromaBotonNo, { passive: false });
  btnNo.addEventListener('mousedown', bromaBotonNo);
}

// --- FUNCIÓN PARA REINICIAR LA WEB ---
function reiniciarTodo() {
  // Pequeña alerta por si le da sin querer
  if (confirm("¿Estás segura de que quieres borrar el progreso y volver a empezar de cero?")) {
    // Borra la memoria del navegador para esta web
    localStorage.removeItem('progreso_cita');
    // Recarga la página instantáneamente
    location.reload();
  }
}
// Inicializar el menú
renderMenu();