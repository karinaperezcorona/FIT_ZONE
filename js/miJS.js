// Define la clase Usuario que sirve como molde para cada cuenta del sistema
class Usuario {
    // Constructor que recibe los datos de cada usuario al crearlo con "new Usuario(...)"
    constructor(user, pass, rol, url, nombre = '') {
        this.user = user; // Guarda el correo o nombre de usuario
        this.pass = pass; // Guarda la contraseña del usuario
        this.rol = rol; // Guarda el rol ('cliente', 'entrenador' o 'admin')
        this.url = url; // Guarda la página HTML a la que se redirige al iniciar sesión
        this.nombre = nombre || user; // Guarda el nombre visible; si viene vacío usa "user"
    }

    // Método que compara el usuario (sin importar mayúsculas) y la contraseña exacta
    validar(inputUser, inputPass) {
        // Devuelve true si usuario y contraseña coinciden, o false si no
        return this.user.toLowerCase() === inputUser.toLowerCase() && this.pass === inputPass;
    }
}

// Arreglo base en memoria con las cuentas de demostración del sistema
const base = [
    new Usuario('cliente', '123', 'cliente', 'perfil.html', 'Cliente FITZONE'), // Usuario cliente corto
    new Usuario('entrenador', '123', 'entrenador', 'perfilEntrenador.html', 'Entrenador FITZONE'), // Usuario entrenador corto
    new Usuario('admin', '123', 'admin', 'administrador.html', 'Administrador FITZONE'), // Usuario admin corto
    new Usuario('cliente@fitzone.com', '123', 'cliente', 'perfil.html', 'Cliente'), // Cliente con correo
    new Usuario('entrenador@fitzone.com', '123', 'entrenador', 'perfilEntrenador.html', 'Alex (Entrenador)'), // Entrenador con correo
    new Usuario('admin@fitzone.com', '123', 'admin', 'administrador.html', 'Administrador'), // Administrador con correo
    new Usuario('karina@gmail.com', '123', 'cliente', 'perfil.html', 'Karina Perez'), // Cuenta cliente de Karina
    new Usuario('alex@fitzone.com', '123', 'entrenador', 'perfilEntrenador.html', 'Alex') // Cuenta entrenador de Alex
];

// Objeto de respaldo en memoria con los datos de entrenadores y rutinas
const FALLBACK_CATALOGO = {
    // Lista de objetos con la información detallada de cada entrenador
    entrenadores: [
        {
            id: 'alex', // Identificador único para buscar al entrenador Alex
            nombre: 'Alex', // Nombre del entrenador
            especialidad: 'POWERLIFTING ESP.', // Área de especialidad
            experiencia: '6+ años', // Años de experiencia
            horario: 'Lunes a Viernes · 7:00 am - 2:00 pm', // Horario de atención
            imagen: 'imagenes/E1.jpg', // Ruta de la foto del entrenador
            bio: 'Entrenador certificado enfocado en optimizar el rendimiento y fuerza de sus alumnos mediante rutinas personalizadas, corrección técnica y seguimiento continuo.', // Descripción breve
            metricas: { masaMuscular: 85, hipertrofia: 90, fuerzaUtil: 75, nutricion: 95 } // Porcentajes para las barras de progreso
        },
        {
            id: 'maria', // Identificador único de Maria
            nombre: 'Maria', // Nombre de la entrenadora
            especialidad: 'COACH DE ENTRENAMIENTO FUNCIONAL', // Especialidad de Maria
            experiencia: '5 años', // Experiencia
            horario: 'Lunes a Sábado · 8:00 am - 3:00 pm', // Horario
            imagen: 'imagenes/E2.jpg', // Ruta de su imagen
            bio: 'Experta en acondicionamiento físico, movilidad y circuitos HIIT diseñados para mejorar tu resistencia, quemar calorías y fortalecer tu cuerpo.', // Biografía
            metricas: { masaMuscular: 78, hipertrofia: 72, fuerzaUtil: 92, nutricion: 88 } // Métricas de desempeño
        },
        {
            id: 'ben', // Identificador único de Ben
            nombre: 'Ben', // Nombre
            especialidad: 'ENTRENADOR DE BOXEO Y CARDIO', // Especialidad
            experiencia: '7 años', // Experiencia
            horario: 'Martes a Sábado · 4:00 pm - 9:00 pm', // Horario
            imagen: 'imagenes/E3.jpg', // Ruta de su imagen
            bio: 'Especialista en técnica de boxeo, agilidad y quema calórica. Desarrolla resistencia aeróbica, velocidad y coordinación.', // Biografía
            metricas: { masaMuscular: 74, hipertrofia: 70, fuerzaUtil: 90, nutricion: 84 } // Métricas
        },
        {
            id: 'chloe', // Identificador único de Chloe
            nombre: 'Chloe', // Nombre
            especialidad: 'INSTRUCTORA DE YOGA Y FLEXIBILIDAD', // Especialidad
            experiencia: '6 años', // Experiencia
            horario: 'Lunes a Viernes · 9:00 am - 1:00 pm', // Horario
            imagen: 'imagenes/E4.jpg', // Ruta de su imagen
            bio: 'Especialista en alineación postural, respiración y fortalecimiento del core para mejorar movilidad articular y prevenir lesiones.', // Biografía
            metricas: { masaMuscular: 68, hipertrofia: 65, fuerzaUtil: 86, nutricion: 92 } // Métricas
        },
        {
            id: 'sofia', // Identificador único de Sofia
            nombre: 'Sofia', // Nombre
            especialidad: 'COACH DE PILATES Y REHABILITACIÓN', // Especialidad
            experiencia: '5 años', // Experiencia
            horario: 'Lunes a Viernes · 3:00 pm - 8:00 pm', // Horario
            imagen: 'imagenes/E5.jpg', // Ruta de su imagen
            bio: 'Especializada en fortalecimiento de zona media, corrección postural y recuperación funcional de bajo impacto.', // Biografía
            metricas: { masaMuscular: 72, hipertrofia: 68, fuerzaUtil: 89, nutricion: 90 } // Métricas
        },
        {
            id: 'diego', // Identificador único de Diego
            nombre: 'Diego', // Nombre
            especialidad: 'ENTRENADOR DE CALISTENIA Y AGILIDAD', // Especialidad
            experiencia: '4 años', // Experiencia
            horario: 'Lunes a Sábado · 5:00 pm - 10:00 pm', // Horario
            imagen: 'imagenes/E6.jpg', // Ruta de su imagen
            bio: 'Especialista en dominio corporal y trabajo con peso propio para desarrollar fuerza relativa, control y agilidad.', // Biografía
            metricas: { masaMuscular: 88, hipertrofia: 82, fuerzaUtil: 96, nutricion: 85 } // Métricas
        }
    ],
    // Lista de rutinas de respaldo usadas en masServicios.html si no carga el JSON
    rutinas: [
        { titulo: 'Full Body Fuerza Inicial', nivel: 'Principiante', duracion: '45 min', enfoque: 'Sentadilla, press banca, remo y core' }, // Rutina 1
        { titulo: 'HIIT Quema Grasa & Cardio', nivel: 'Intermedio', duracion: '35 min', enfoque: 'Intervalos de alta intensidad y movilidad' }, // Rutina 2
        { titulo: 'Hipertrofia Push / Pull / Legs', nivel: 'Avanzado', duracion: '60 min', enfoque: 'Volumen progresivo para masa muscular' } // Rutina 3
    ]
};

// Función que lee un dato guardado en localStorage y lo convierte de texto JSON a objeto/arreglo JS
function leerLocalJSON(clave, valorPorDefecto) {
    try {
        const raw = localStorage.getItem(clave); // Busca el texto guardado bajo esa clave en localStorage
        return raw ? JSON.parse(raw) : valorPorDefecto; // Si existe lo convierte con JSON.parse; si no, regresa el valor por defecto
    } catch {
        return valorPorDefecto; // Si el JSON está dañado o falla, devuelve el valor por defecto sin romper la página
    }
}

// Función que convierte un objeto o arreglo JS a texto JSON y lo guarda en localStorage
function guardarLocalJSON(clave, valor) {
    localStorage.setItem(clave, JSON.stringify(valor)); // Serializa el valor con JSON.stringify y lo persiste en el navegador
}

// Función que lee la sesión activa del navegador (sessionStorage) y la convierte de texto a objeto
function leerSesion() {
    try {
        const raw = sessionStorage.getItem('sesionActiva'); // Obtiene el texto guardado bajo 'sesionActiva'
        return raw ? JSON.parse(raw) : null; // Si existe lo convierte en objeto; si no, regresa null
    } catch {
        return null; // Si ocurre un error al leer o parsear, devuelve null
    }
}

// Función que guarda en sessionStorage los datos del usuario conectado (sin incluir la contraseña)
function guardarSesionSinPassword(usuario) {
    // Crea un objeto nuevo solo con los datos públicos de la sesión (nunca guarda la contraseña)
    const sesionSegura = {
        user: usuario.user, // Correo o usuario
        nombre: usuario.nombre || usuario.user, // Nombre para mostrar en pantalla
        rol: usuario.rol, // Rol para validar permisos
        url: usuario.url // Página de destino según su rol
    };
    sessionStorage.setItem('sesionActiva', JSON.stringify(sesionSegura)); // Convierte el objeto a texto JSON y lo guarda en sessionStorage
}

// Función que une las cuentas base con las cuentas registradas y contraseñas cambiadas en localStorage
function obtenerUsuariosDisponibles() {
    const registrados = leerLocalJSON('fitzone_usuarios', []); // Lee del localStorage las cuentas creadas en crearCuenta.html
    const clavesPersonalizadas = leerLocalJSON('fitzone_claves', {}); // Lee del localStorage las contraseñas actualizadas por los usuarios

    // Combina el arreglo base con los usuarios registrados convertidos a instancias de la clase Usuario
    const combinados = [
        ...base, // Copia todos los usuarios base
        ...registrados.map(u => new Usuario(u.user, u.pass, u.rol || 'cliente', u.url || 'perfil.html', u.nombre)) // Convierte cada objeto guardado en Usuario
    ];

    // Revisa si algún usuario cambió su contraseña y devuelve la lista actualizada
    return combinados.map(u => {
        const claveOverride = clavesPersonalizadas[u.user.toLowerCase()]; // Busca si hay contraseña nueva para ese correo
        return claveOverride ? new Usuario(u.user, claveOverride, u.rol, u.url, u.nombre) : u; // Si hay nueva clave la aplica; si no, deja el usuario igual
    });
}

// Función auxiliar para mostrar mensajes de éxito o error en un elemento HTML del DOM
function mostrarMensajeDOM(elemento, mensaje, tipo = 'error') {
    if (!elemento) return; // Si el elemento no existe en la página, detiene la función
    elemento.textContent = mensaje; // Coloca el texto del mensaje de forma segura
    elemento.className = `feedback-dom feedback-${tipo}`; // Aplica la clase visual ('feedback-ok' o 'feedback-error')
    elemento.hidden = false; // Hace visible el elemento quitando el atributo hidden
}

// Función de seguridad que reemplaza caracteres especiales para evitar inyección HTML al usar innerHTML
function escaparHTML(texto) {
    return String(texto) // Convierte cualquier valor a cadena de texto
        .replace(/&/g, '&amp;') // Reemplaza & por su entidad HTML
        .replace(/</g, '&lt;') // Reemplaza < por su entidad HTML
        .replace(/>/g, '&gt;') // Reemplaza > por su entidad HTML
        .replace(/"/g, '&quot;'); // Reemplaza comillas dobles por su entidad HTML
}

// Función que valida el formulario de inicio de sesión
function iniciarSesion(e) {
    if (e) e.preventDefault(); // Evita que el formulario recargue la página al enviarse

    const inputUserEl = document.querySelector('input[type="email"], input[type="text"]'); // Busca el input de correo o texto
    const inputPassEl = document.querySelector('input[type="password"]'); // Busca el input de contraseña
    const feedback = document.getElementById('login-feedback'); // Obtiene el párrafo donde se muestran avisos

    const inputUser = inputUserEl ? inputUserEl.value.trim() : ''; // Toma el texto del usuario sin espacios al inicio/final
    const inputPass = inputPassEl ? inputPassEl.value.trim() : ''; // Toma el texto de la contraseña sin espacios

    // Valida que ninguno de los dos campos esté vacío
    if (!inputUser || !inputPass) {
        mostrarMensajeDOM(feedback, 'Ingresa tu correo/usuario y contraseña.', 'error'); // Muestra aviso de error
        return; // Sale de la función sin continuar
    }

    // Busca entre todos los usuarios disponibles (base + localStorage) si alguno coincide con validar()
    const usuarioAutenticado = obtenerUsuariosDisponibles().find(u => u.validar(inputUser, inputPass));

    // Si encontró coincidencia, guarda la sesión y redirige a la página del rol
    if (usuarioAutenticado) {
        guardarSesionSinPassword(usuarioAutenticado); // Guarda la sesión en sessionStorage
        window.location.href = usuarioAutenticado.url; // Redirige al perfil correspondiente
    } else {
        // Si no coincidió ningún usuario, muestra el mensaje de credenciales incorrectas
        mostrarMensajeDOM(
            feedback,
            'Credenciales incorrectas. Usa cliente@fitzone.com, entrenador@fitzone.com o admin@fitzone.com con clave 123 (o tu cuenta registrada).',
            'error'
        );
    }
}

// Función que valida el formulario de registro y guarda la nueva cuenta en localStorage
function registrarCuenta(e) {
    if (e) e.preventDefault(); // Evita la recarga automática de la página al enviar el formulario

    const nombreEl = document.getElementById('reg-nombre'); // Obtiene el input de nombre
    const correoEl = document.getElementById('reg-correo'); // Obtiene el input de correo
    const passEl = document.getElementById('reg-pass'); // Obtiene el input de contraseña
    const confirmarEl = document.getElementById('reg-confirmar'); // Obtiene el input de confirmar contraseña
    const feedback = document.getElementById('registro-feedback'); // Obtiene el contenedor de mensajes

    const nombre = nombreEl ? nombreEl.value.trim() : ''; // Lee el nombre limpio de espacios
    const correo = correoEl ? correoEl.value.trim().toLowerCase() : ''; // Lee el correo en minúsculas
    const pass = passEl ? passEl.value.trim() : ''; // Lee la contraseña
    const confirmar = confirmarEl ? confirmarEl.value.trim() : ''; // Lee la confirmación de contraseña

    // Verifica que todos los campos tengan contenido
    if (!nombre || !correo || !pass || !confirmar) {
        mostrarMensajeDOM(feedback, 'Todos los campos son obligatorios.', 'error'); // Muestra error si falta alguno
        return; // Detiene el registro
    }

    // Valida con expresión regular que el correo tenga formato válido (algo@algo.algo)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        mostrarMensajeDOM(feedback, 'Ingresa un correo electrónico válido.', 'error'); // Muestra error de formato
        return; // Detiene el registro
    }

    // Exige que la contraseña tenga mínimo 3 caracteres
    if (pass.length < 3) {
        mostrarMensajeDOM(feedback, 'La contraseña debe tener al menos 3 caracteres.', 'error'); // Muestra error de longitud
        return; // Detiene el registro
    }

    // Verifica que la contraseña y su confirmación sean iguales
    if (pass !== confirmar) {
        mostrarMensajeDOM(feedback, 'Las contraseñas no coinciden.', 'error'); // Muestra error de coincidencia
        return; // Detiene el registro
    }

    // Revisa si el correo ya existe en las cuentas base o en las guardadas en localStorage
    const existe = obtenerUsuariosDisponibles().some(u => u.user.toLowerCase() === correo);
    if (existe) {
        mostrarMensajeDOM(feedback, 'Este correo ya está registrado. Inicia sesión.', 'error'); // Avisa que ya existe
        return; // Detiene el registro
    }

    const nuevoUsuario = new Usuario(correo, pass, 'cliente', 'perfil.html', nombre); // Crea una instancia de Usuario con rol 'cliente'
    const registrados = leerLocalJSON('fitzone_usuarios', []); // Lee la lista actual de cuentas registradas en localStorage
    registrados.push({ user: correo, pass, rol: 'cliente', url: 'perfil.html', nombre }); // Agrega el nuevo usuario al arreglo
    guardarLocalJSON('fitzone_usuarios', registrados); // Guarda la lista actualizada en localStorage

    guardarSesionSinPassword(nuevoUsuario); // Inicia la sesión del usuario recién creado en sessionStorage
    mostrarMensajeDOM(feedback, 'Cuenta creada correctamente. Redirigiendo a tu perfil...', 'ok'); // Muestra mensaje de éxito
    // Espera 600 milisegundos antes de redirigir al perfil
    setTimeout(() => {
        window.location.href = 'perfil.html'; // Redirige a la vista de cliente
    }, 600);
}

// Función para cerrar la sesión activa y volver al login
function cerrarSesion(e) {
    if (e) e.preventDefault(); // Evita que el enlace navegue inmediatamente antes de confirmar
    const confirmar = confirm('¿Estás seguro de que deseas cerrar sesión?'); // Pide confirmación al usuario
    if (confirmar) {
        sessionStorage.removeItem('sesionActiva'); // Borra la sesión guardada en sessionStorage
        window.location.href = 'iniciarSesion.html'; // Redirige a la pantalla de inicio de sesión
    }
}

// Función que protege las páginas privadas comprobando sesión y rol requerido
function verificarAcceso(rolRequerido) {
    const sesion = leerSesion(); // Lee la sesión actual desde sessionStorage

    // Si no hay nadie logueado, muestra alerta y manda a iniciarSesion.html
    if (!sesion) {
        alert('Debes iniciar sesión para acceder a este perfil.'); // Aviso al usuario
        window.location.href = 'iniciarSesion.html'; // Redirige al login
        return null; // Devuelve null indicando acceso denegado
    }

    // Si el rol no coincide con el requerido y tampoco es admin, redirige a su propia página
    if (sesion.rol !== rolRequerido && sesion.rol !== 'admin') {
        alert('No tienes permiso para ver este perfil. Redirigiendo a tu página correspondiente...'); // Aviso de permiso
        window.location.href = sesion.url || 'iniciarSesion.html'; // Redirige a la URL de su rol
        return null; // Devuelve null
    }

    return sesion; // Si pasó las validaciones, regresa el objeto de sesión
}

// Función que evita entrar al login o registro si ya hay una sesión iniciada
function saltarLoginSiAutenticado() {
    const sesion = leerSesion(); // Consulta si existe una sesión activa
    if (sesion && sesion.url) {
        window.location.href = sesion.url; // Redirige directamente a su perfil
    }
}

// Función que rellena los datos de perfil.html y administrador.html desde sessionStorage y localStorage
function inicializarVistaPerfil(sesion, esAdmin) {
    if (!sesion) return; // Si no hay sesión válida, no hace nada

    const perfilesGuardados = leerLocalJSON('fitzone_perfiles', {}); // Lee los perfiles editados en localStorage
    const claveUsuario = sesion.user.toLowerCase(); // Usa el correo en minúsculas como identificador único del usuario
    const datosExtra = perfilesGuardados[claveUsuario] || {}; // Obtiene los datos guardados de este usuario o un objeto vacío

    const nombreMostrar = datosExtra.nombre || sesion.nombre || (esAdmin ? 'Administrador' : 'Cliente'); // Toma el nombre guardado o el de sesión
    const telefonoMostrar = datosExtra.telefono || '+57 317 4807'; // Toma el teléfono guardado o el valor por defecto
    const nacimientoMostrar = datosExtra.nacimiento || '14 / Octubre / 1998'; // Toma la fecha guardada o el valor por defecto
    const edadMostrar = datosExtra.edad || '27 años'; // Toma la edad guardada o el valor por defecto
    const generoMostrar = datosExtra.genero || 'No especificado'; // Toma el género guardado o el valor por defecto

    const avatarNombre = document.querySelector('.usuario-datos-rapidos h3'); // Selecciona el título junto al avatar
    const avatarCorreo = document.querySelector('.usuario-datos-rapidos p'); // Selecciona el subtítulo junto al avatar
    if (avatarNombre) avatarNombre.textContent = nombreMostrar; // Actualiza el nombre junto al avatar
    if (avatarCorreo) avatarCorreo.textContent = `${sesion.user} · Rol: ${sesion.rol.toUpperCase()}`; // Muestra correo y rol en mayúsculas

    const campoNombre = document.getElementById('perfil-nombre'); // Campo nombre en la tarjeta de información
    const campoCorreo = document.getElementById('perfil-correo'); // Campo correo
    const campoTelefono = document.getElementById('perfil-telefono'); // Campo teléfono
    const campoNacimiento = document.getElementById('perfil-nacimiento'); // Campo fecha de nacimiento
    const campoEdad = document.getElementById('perfil-edad'); // Campo edad
    const campoGenero = document.getElementById('perfil-genero'); // Campo género

    if (campoNombre) campoNombre.textContent = nombreMostrar; // Escribe el nombre en el DOM
    if (campoCorreo) campoCorreo.textContent = sesion.user; // Escribe el correo en el DOM
    if (campoTelefono) campoTelefono.textContent = telefonoMostrar; // Escribe el teléfono
    if (campoNacimiento) campoNacimiento.textContent = nacimientoMostrar; // Escribe la fecha de nacimiento
    if (campoEdad) campoEdad.textContent = edadMostrar; // Escribe la edad
    if (campoGenero) campoGenero.textContent = generoMostrar; // Escribe el género

    // Carga los objetivos personalizados guardados para este usuario en localStorage
    const objetivosGuardados = leerLocalJSON(`fitzone_objetivos_${claveUsuario}`, []); // Lee el arreglo de objetivos desde localStorage
    const listaObjetivos = document.querySelector('.objetivos-lista'); // Selecciona el contenedor de objetivos en el HTML
    if (listaObjetivos && objetivosGuardados.length > 0) {
        // Recorre cada objetivo guardado y crea sus elementos HTML en la lista
        objetivosGuardados.forEach(obj => {
            const hr = document.createElement('hr'); // Crea una línea separadora <hr>
            hr.className = 'linea-separadora'; // Le asigna la clase CSS
            const item = document.createElement('div'); // Crea un <div> para el objetivo
            item.className = 'objetivo-item'; // Le asigna la clase de ítem de objetivo
            item.innerHTML = `<span>✅</span><p>${escaparHTML(obj)}</p>`; // Inserta el ícono y el texto escapado
            listaObjetivos.appendChild(hr); // Agrega la línea separadora al DOM
            listaObjetivos.appendChild(item); // Agrega el objetivo al DOM
        });
    }

    // Botón "Ver más" en tarjeta de Objetivos
    const btnVerMas = document.querySelector('.btn-neon-full'); // Selecciona el botón "Ver más"
    const panelExtra = document.getElementById('panel-ver-mas'); // Selecciona el panel oculto con detalles extra
    if (btnVerMas && panelExtra) {
        // Escucha el clic para alternar entre mostrar y ocultar el panel extra
        btnVerMas.addEventListener('click', () => {
            const abierto = !panelExtra.hidden; // Comprueba si actualmente está visible
            panelExtra.hidden = abierto; // Invierte su estado de visibilidad
            btnVerMas.textContent = abierto ? 'Ver más' : 'Ver menos'; // Cambia el texto del botón
        });
    }

    // Menú lateral interactivo (Mi Perfil, Contraseña, Asistencia, Membresía, Configuración)
    const contenedorSeccion = document.getElementById('panel-dinamico-sidebar'); // Panel donde se cargan las secciones del menú
    const btnMiPerfil = document.querySelector('.perfil-sidebar .menu-btn'); // Botón "Mi Perfil" del menú lateral
    const enlacesSidebar = document.querySelectorAll('.menu-opciones a'); // Todos los enlaces de opciones del sidebar
    const tarjetasPrincipales = document.querySelectorAll('.perfil-contenido > .tarjeta-info'); // Tarjetas principales del perfil

    // Función interna para marcar visualmente qué botón del menú lateral está activo
    function activarEnlace(enlaceObjetivo) {
        if (btnMiPerfil) btnMiPerfil.classList.remove('activo'); // Quita la clase activa de "Mi Perfil"
        enlacesSidebar.forEach(a => a.classList.remove('activo-opcion')); // Quita la clase activa de todos los demás enlaces
        if (enlaceObjetivo) {
            enlaceObjetivo.classList.add(enlaceObjetivo === btnMiPerfil ? 'activo' : 'activo-opcion'); // Activa solo el seleccionado
        }
    }

    // Si hacen clic en "Mi Perfil", vuelve a mostrar las tarjetas originales y oculta el panel dinámico
    if (btnMiPerfil && contenedorSeccion) {
        btnMiPerfil.addEventListener('click', e => {
            e.preventDefault(); // Evita recargar la página
            activarEnlace(btnMiPerfil); // Marca "Mi Perfil" como activo
            tarjetasPrincipales.forEach(t => { t.hidden = false; }); // Muestra todas las tarjetas principales
            contenedorSeccion.hidden = true; // Oculta el panel dinámico
            contenedorSeccion.innerHTML = ''; // Limpia el contenido HTML del panel dinámico
        });
    }

    // Configura el evento clic para cada opción del menú lateral
    enlacesSidebar.forEach(enlace => {
        enlace.addEventListener('click', e => {
            e.preventDefault(); // Evita navegar con "#"
            if (!contenedorSeccion) return; // Si no existe el contenedor dinámico, termina

            activarEnlace(enlace); // Marca este enlace como activo
            tarjetasPrincipales.forEach(t => { t.hidden = true; }); // Oculta las tarjetas principales
            contenedorSeccion.hidden = false; // Muestra el panel dinámico

            const seccion = enlace.dataset.section || enlace.textContent.trim().toLowerCase(); // Obtiene el nombre de la sección desde data-section
            renderizarSeccionSidebar(seccion, contenedorSeccion, sesion, esAdmin); // Dibuja la sección elegida
        });
    });
}

// Función que genera el HTML y eventos de cada sección del menú lateral del perfil
function renderizarSeccionSidebar(seccion, contenedor, sesion, esAdmin) {
    const claveUsuario = sesion.user.toLowerCase(); // Obtiene el identificador del usuario en minúsculas

    // Sección 1: Cambiar contraseña (persiste el cambio en localStorage)
    if (seccion.includes('contrase')) {
        // Inserta en el panel el formulario para cambiar contraseña
        contenedor.innerHTML = `
            <h3>Cambiar contraseña</h3>
            <form id="form-cambiar-pass" class="panel-form">
                <input type="password" id="nueva-pass" placeholder="Nueva contraseña (mín. 3 caracteres)" aria-label="Nueva contraseña" required>
                <input type="password" id="confirmar-nueva-pass" placeholder="Confirmar contraseña" aria-label="Confirmar contraseña" required>
                <button type="submit" class="btn-neon-full">Guardar nueva contraseña</button>
                <p id="pass-feedback" class="feedback-dom" hidden></p>
            </form>
        `;
        const form = document.getElementById('form-cambiar-pass'); // Obtiene el formulario recién creado
        // Escucha el envío del formulario de cambio de contraseña
        form.addEventListener('submit', ev => {
            ev.preventDefault(); // Evita recargar la página
            const nueva = document.getElementById('nueva-pass').value.trim(); // Lee la nueva contraseña
            const conf = document.getElementById('confirmar-nueva-pass').value.trim(); // Lee la confirmación
            const fb = document.getElementById('pass-feedback'); // Obtiene el párrafo de retroalimentación
            // Verifica longitud mínima y coincidencia
            if (nueva.length < 3 || nueva !== conf) {
                mostrarMensajeDOM(fb, 'Verifica que ambas contraseñas coincidan y tengan mínimo 3 caracteres.', 'error'); // Muestra error
                return; // Detiene la ejecución
            }
            const claves = leerLocalJSON('fitzone_claves', {}); // Lee el diccionario de contraseñas guardadas en localStorage
            claves[claveUsuario] = nueva; // Guarda o sobrescribe la contraseña de este usuario
            guardarLocalJSON('fitzone_claves', claves); // Persiste el diccionario actualizado en localStorage
            mostrarMensajeDOM(fb, 'Contraseña actualizada en localStorage.', 'ok'); // Confirma al usuario
            form.reset(); // Limpia los campos del formulario
        });
        return; // Termina esta sección
    }

    // Sección 2: Asistencia (y mensajes de contacto desde localStorage si el usuario es administrador)
    if (seccion.includes('asistencia')) {
        // Lee las asistencias del usuario desde localStorage o usa dos registros iniciales por defecto
        const asistencias = leerLocalJSON(`fitzone_asistencia_${claveUsuario}`, [
            '24/11/2026 - Entrenamiento de Fuerza',
            '25/11/2026 - Cardio y Movilidad'
        ]);
        const mensajes = esAdmin ? leerLocalJSON('fitzone_mensajes', []) : []; // Si es admin, lee los mensajes guardados desde Contactos

        // Dibuja la lista de asistencias, el botón de check-in y, si es admin, los mensajes recibidos
        contenedor.innerHTML = `
            <h3>${esAdmin ? 'Asistencia y Mensajes de Contacto' : 'Registro de Asistencia'}</h3>
            <ul class="lista-panel" id="lista-asistencias">
                ${asistencias.map(a => `<li>✓ ${escaparHTML(a)}</li>`).join('')}
            </ul>
            <button type="button" id="btn-check-in" class="btn-neon-full">Registrar asistencia de hoy</button>
            ${esAdmin ? `
                <hr class="linea-separadora">
                <h4 class="subtitulo-panel">Mensajes recibidos (${mensajes.length})</h4>
                <ul class="lista-panel">
                    ${mensajes.length ? mensajes.map(m => `<li><strong>${escaparHTML(m.nombre)}</strong> (${escaparHTML(m.correo)}): ${escaparHTML(m.mensaje)}</li>`).join('') : '<li>Sin mensajes registrados aún en Contactos.</li>'}
                </ul>
            ` : ''}
        `;

        // Escucha el clic en "Registrar asistencia de hoy"
        document.getElementById('btn-check-in').addEventListener('click', () => {
            const hoy = new Date().toLocaleDateString('es-MX'); // Obtiene la fecha actual en formato local (dd/mm/aaaa)
            asistencias.unshift(`${hoy} - Check-in registrado`); // Agrega la nueva asistencia al inicio del arreglo
            guardarLocalJSON(`fitzone_asistencia_${claveUsuario}`, asistencias); // Guarda la lista actualizada en localStorage
            renderizarSeccionSidebar('asistencia', contenedor, sesion, esAdmin); // Vuelve a dibujar la sección para mostrar el cambio
        });
        return; // Termina esta sección
    }

    // Sección 3: Membresía (y listado de cuentas registradas en localStorage para el administrador)
    if (seccion.includes('membres')) {
        const membresia = leerLocalJSON(`fitzone_membresia_${claveUsuario}`, null) || leerLocalJSON('fitzone_membresia_ultima', null); // Busca la membresía del usuario o la última seleccionada
        const registrados = esAdmin ? leerLocalJSON('fitzone_usuarios', []) : []; // Si es admin, lee las cuentas registradas en localStorage

        // Inserta los datos de la membresía activa y, si es admin, la lista de cuentas registradas
        contenedor.innerHTML = `
            <h3>${esAdmin ? 'Membresía y Usuarios Registrados' : 'Mi Membresía Activa'}</h3>
            ${membresia ? `
                <div class="info-bloque">
                    <p><span>Plan actual:</span> ${escaparHTML(membresia.plan)}</p>
                    <p><span>Costo:</span> ${escaparHTML(membresia.precio)}</p>
                    <p><span>Fecha de activación:</span> ${escaparHTML(membresia.fecha)}</p>
                </div>
            ` : '<p class="texto-suave">Aún no has seleccionado un plan en la sección de Planes.</p>'}
            <a href="planes.html" class="btn-neon-full btn-link" style="margin-top: 14px;">Explorar o cambiar plan</a>
            ${esAdmin ? `
                <hr class="linea-separadora">
                <h4 class="subtitulo-panel">Cuentas registradas en localStorage (${registrados.length})</h4>
                <ul class="lista-panel">
                    ${registrados.length ? registrados.map(u => `<li>${escaparHTML(u.nombre)} — ${escaparHTML(u.user)} (${escaparHTML(u.rol)})</li>`).join('') : '<li>Solo cuentas base de demostración activas.</li>'}
                </ul>
            ` : ''}
        `;
        return; // Termina esta sección
    }

    // Sección 4: Configuración de Perfil (opción por defecto si no entró a las anteriores)
    // Dibuja el formulario para editar nombre, teléfono o agregar un nuevo objetivo
    contenedor.innerHTML = `
        <h3>Configuración de Perfil</h3>
        <form id="form-config-perfil" class="panel-form">
            <input type="text" id="cfg-nombre" value="${escaparHTML(sesion.nombre || '')}" placeholder="Nombre completo" aria-label="Nombre completo" required>
            <input type="text" id="cfg-telefono" placeholder="Teléfono (ej. +52 55 1234 5678)" aria-label="Teléfono">
            <input type="text" id="cfg-objetivo" placeholder="Agregar nuevo objetivo (ej. Correr 5 km)" aria-label="Nuevo objetivo">
            <button type="submit" class="btn-neon-full">Guardar cambios</button>
            <p id="cfg-feedback" class="feedback-dom" hidden></p>
        </form>
    `;

    // Escucha el envío del formulario de configuración
    document.getElementById('form-config-perfil').addEventListener('submit', ev => {
        ev.preventDefault(); // Evita recargar la página
        const nuevoNombre = document.getElementById('cfg-nombre').value.trim(); // Lee el nuevo nombre
        const nuevoTel = document.getElementById('cfg-telefono').value.trim(); // Lee el nuevo teléfono
        const nuevoObj = document.getElementById('cfg-objetivo').value.trim(); // Lee el nuevo objetivo

        const perfiles = leerLocalJSON('fitzone_perfiles', {}); // Lee el objeto de perfiles guardados en localStorage
        // Actualiza los datos de este usuario conservando sus campos previos
        perfiles[claveUsuario] = {
            ...(perfiles[claveUsuario] || {}), // Mantiene propiedades anteriores si existían
            nombre: nuevoNombre || sesion.nombre, // Guarda el nuevo nombre o mantiene el de sesión
            ...(nuevoTel ? { telefono: nuevoTel } : {}) // Solo sobrescribe teléfono si el usuario escribió uno
        };
        guardarLocalJSON('fitzone_perfiles', perfiles); // Persiste los datos del perfil en localStorage

        // Refleja inmediatamente el nuevo nombre en el DOM y en sessionStorage
        if (nuevoNombre) {
            sesion.nombre = nuevoNombre; // Actualiza el nombre en el objeto de sesión
            guardarSesionSinPassword(sesion); // Actualiza sessionStorage sin perder la sesión
            const avatarNombre = document.querySelector('.usuario-datos-rapidos h3'); // Busca el nombre del avatar
            const campoNombre = document.getElementById('perfil-nombre'); // Busca el campo nombre de la tarjeta
            if (avatarNombre) avatarNombre.textContent = nuevoNombre; // Actualiza el texto junto al avatar
            if (campoNombre) campoNombre.textContent = nuevoNombre; // Actualiza el texto en la tarjeta de info
        }

        // Refleja inmediatamente el nuevo teléfono en el DOM si fue capturado
        if (nuevoTel) {
            const campoTelefono = document.getElementById('perfil-telefono'); // Busca el elemento del teléfono
            if (campoTelefono) campoTelefono.textContent = nuevoTel; // Actualiza el texto del teléfono
        }

        // Si escribió un nuevo objetivo, lo guarda en localStorage y lo agrega también al DOM
        if (nuevoObj) {
            const objetivos = leerLocalJSON(`fitzone_objetivos_${claveUsuario}`, []); // Lee los objetivos guardados
            objetivos.push(nuevoObj); // Agrega el nuevo objetivo al arreglo
            guardarLocalJSON(`fitzone_objetivos_${claveUsuario}`, objetivos); // Guarda los objetivos actualizados en localStorage

            const listaObjetivos = document.querySelector('.objetivos-lista'); // Busca la lista de objetivos en pantalla
            if (listaObjetivos) {
                const hr = document.createElement('hr'); // Crea una línea separadora <hr>
                hr.className = 'linea-separadora'; // Asigna la clase CSS
                const item = document.createElement('div'); // Crea el contenedor del nuevo objetivo
                item.className = 'objetivo-item'; // Asigna la clase CSS
                item.innerHTML = `<span>✅</span><p>${escaparHTML(nuevoObj)}</p>`; // Inserta ícono y texto escapado
                listaObjetivos.appendChild(hr); // Añade la línea separadora al DOM
                listaObjetivos.appendChild(item); // Añade el objetivo al DOM
            }
        }

        const fb = document.getElementById('cfg-feedback'); // Obtiene el párrafo de aviso
        mostrarMensajeDOM(fb, 'Datos guardados en localStorage. Vuelve a "Mi Perfil" para verlos reflejados.', 'ok'); // Muestra confirmación
    });
}

// Función para manejar los botones de suscripción en planes.html y guardar el plan en localStorage
function inicializarPlanes() {
    const botones = document.querySelectorAll('.btn-suscribirse'); // Selecciona todos los botones "SUSCRIBIRSE"
    const feedback = document.getElementById('planes-feedback'); // Obtiene el cuadro de mensaje en planes.html

    // Recorre cada botón para asignarle su evento clic
    botones.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.plan-card'); // Busca la tarjeta padre del botón presionado
            const plan = card ? card.querySelector('h3').textContent.trim() : 'PLAN FITZONE'; // Extrae el nombre del plan
            const precio = card ? card.querySelector('.precio').textContent.trim() : ''; // Extrae el precio del plan
            const sesion = leerSesion(); // Revisa si el usuario tiene sesión iniciada

            // Crea el objeto con los detalles de la suscripción seleccionada
            const registro = {
                plan, // Nombre del plan elegido
                precio, // Costo mensual del plan
                fecha: new Date().toLocaleDateString('es-MX'), // Fecha actual de activación
                usuario: sesion ? sesion.user : 'invitado' // Correo del usuario conectado o 'invitado'
            };

            // Si hay sesión iniciada, guarda la membresía vinculada a ese correo en localStorage
            if (sesion) {
                guardarLocalJSON(`fitzone_membresia_${sesion.user.toLowerCase()}`, registro); // Persiste la membresía del usuario
            }
            guardarLocalJSON('fitzone_membresia_ultima', registro); // Guarda también la última suscripción como respaldo

            // Si existe el elemento de retroalimentación, muestra el mensaje con enlace al perfil o al login
            if (feedback) {
                const destino = sesion ? (sesion.url || 'perfil.html') : 'iniciarSesion.html'; // Elige URL según haya sesión
                const textoDestino = sesion ? 'Ver en mi perfil' : 'Iniciar sesión para vincularla'; // Texto del enlace
                // Inserta el mensaje HTML de confirmación con datos escapados
                feedback.innerHTML = `✅ Te suscribiste al <strong>${escaparHTML(plan)}</strong> (${escaparHTML(precio)}). <a href="${destino}" style="color:#39FF14; text-decoration:underline; margin-left:8px;">${textoDestino}</a>`;
                feedback.className = 'feedback-dom feedback-ok'; // Aplica estilo de éxito
                feedback.hidden = false; // Hace visible el mensaje
                feedback.scrollIntoView({ behavior: 'smooth', block: 'center' }); // Desplaza suavemente la pantalla hacia el aviso
            }
        });
    });
}

// Función para validar y guardar en localStorage los mensajes del formulario de contactos.html
function inicializarContacto() {
    const form = document.getElementById('form-contacto'); // Obtiene el formulario de contacto
    const feedback = document.getElementById('contacto-feedback'); // Obtiene el párrafo de respuesta
    if (!form) return; // Si no existe el formulario en la página, termina

    // Escucha el evento submit del formulario
    form.addEventListener('submit', e => {
        e.preventDefault(); // Evita recargar la página
        const nombre = document.getElementById('nombre').value.trim(); // Lee el nombre del remitente
        const correo = document.getElementById('correo').value.trim(); // Lee el correo del remitente
        const mensaje = document.getElementById('mensaje').value.trim(); // Lee el texto del mensaje

        // Comprueba que no falte ningún dato
        if (!nombre || !correo || !mensaje) {
            mostrarMensajeDOM(feedback, 'Por favor completa todos los campos.', 'error'); // Muestra error si falta algo
            return; // Detiene el envío
        }

        const mensajes = leerLocalJSON('fitzone_mensajes', []); // Lee los mensajes guardados previamente en localStorage
        // Agrega el nuevo mensaje al inicio del arreglo
        mensajes.unshift({
            nombre, // Nombre ingresado
            correo, // Correo ingresado
            mensaje, // Mensaje ingresado
            fecha: new Date().toLocaleString('es-MX') // Fecha y hora actual
        });
        guardarLocalJSON('fitzone_mensajes', mensajes); // Guarda la lista actualizada en localStorage

        mostrarMensajeDOM(feedback, `¡Gracias ${nombre}! Tu mensaje fue recibido y guardado correctamente.`, 'ok'); // Muestra aviso de éxito
        form.reset(); // Limpia todos los campos del formulario
    });
}

// Función asíncrona que carga los datos de entrenadores y controla el modal en entrenadores.html
async function inicializarEntrenadores() {
    const botones = document.querySelectorAll('.btn-perfil'); // Selecciona todos los botones "Ver Perfil Completo"
    const modal = document.getElementById('modal-entrenador'); // Obtiene el fondo del modal
    if (!modal || botones.length === 0) return; // Si no hay modal o botones, termina

    let catalogo = FALLBACK_CATALOGO; // Usa primero el catálogo en memoria como respaldo
    try {
        const resp = await fetch('data/fitzone.json'); // Intenta descargar el archivo JSON local
        if (resp.ok) {
            catalogo = await resp.json(); // Si la respuesta fue exitosa, reemplaza el catálogo con los datos del JSON
        }
    } catch {
        // Si falla (por ejemplo al abrir con file:// sin servidor), conserva FALLBACK_CATALOGO
    }

    const cerrarBtn = document.getElementById('cerrar-modal-entrenador'); // Obtiene el botón "×" para cerrar el modal
    const cuerpoModal = document.getElementById('modal-entrenador-contenido'); // Obtiene el contenedor interno del modal

    // Función interna que busca al entrenador por su id y rellena el modal
    function abrirModal(entrenadorId) {
        const entrenador = catalogo.entrenadores.find(t => t.id === entrenadorId) || catalogo.entrenadores[0]; // Busca al entrenador o toma el primero
        // Construye el HTML con foto, especialidad, bio y barras de métricas del entrenador
        cuerpoModal.innerHTML = `
            <div class="modal-trainer-header">
                <img src="${escaparHTML(entrenador.imagen)}" alt="${escaparHTML(entrenador.nombre)}">
                <div>
                    <h2>${escaparHTML(entrenador.nombre)}</h2>
                    <p class="specialty">${escaparHTML(entrenador.especialidad)}</p>
                    <p class="modal-meta">Experiencia: ${escaparHTML(entrenador.experiencia)} · ${escaparHTML(entrenador.horario)}</p>
                </div>
            </div>
            <p class="modal-bio">${escaparHTML(entrenador.bio)}</p>
            <div class="barras-lista">
                <div class="barra-item">
                    <span class="barra-etiqueta">Masa muscular (${entrenador.metricas.masaMuscular}%)</span>
                    <div class="barra-track"><div class="barra-fill" style="width:${entrenador.metricas.masaMuscular}%"></div></div>
                </div>
                <div class="barra-item">
                    <span class="barra-etiqueta">Hipertrofia (${entrenador.metricas.hipertrofia}%)</span>
                    <div class="barra-track"><div class="barra-fill" style="width:${entrenador.metricas.hipertrofia}%"></div></div>
                </div>
                <div class="barra-item">
                    <span class="barra-etiqueta">Fuerza útil (${entrenador.metricas.fuerzaUtil}%)</span>
                    <div class="barra-track"><div class="barra-fill" style="width:${entrenador.metricas.fuerzaUtil}%"></div></div>
                </div>
                <div class="barra-item">
                    <span class="barra-etiqueta">Nutrición (${entrenador.metricas.nutricion}%)</span>
                    <div class="barra-track"><div class="barra-fill" style="width:${entrenador.metricas.nutricion}%"></div></div>
                </div>
            </div>
        `;
        modal.hidden = false; // Muestra el modal quitando el atributo hidden
    }

    // Asigna el evento clic a cada botón de tarjeta de entrenador
    botones.forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault(); // Evita que el enlace "#" haga scroll hacia arriba
            const id = btn.dataset.trainer || 'alex'; // Lee el atributo data-trainer del botón
            abrirModal(id); // Abre el modal con los datos de ese entrenador
        });
    });

    // Si existe el botón cerrar, oculta el modal al hacer clic en él
    if (cerrarBtn) {
        cerrarBtn.addEventListener('click', () => { modal.hidden = true; }); // Cierra el modal
    }
    // Permite cerrar el modal haciendo clic fuera de la tarjeta (en el fondo oscuro)
    modal.addEventListener('click', e => {
        if (e.target === modal) modal.hidden = true; // Si el clic fue exactamente en el fondo, oculta el modal
    });
}

// Función asíncrona que carga rutinas locales y recetas desde una API en masServicios.html
async function inicializarServiciosAPI() {
    const gridRutinas = document.getElementById('rutinas-json-grid'); // Contenedor de tarjetas de rutinas
    const gridNutricion = document.getElementById('api-nutricion-grid'); // Contenedor de tarjetas nutricionales
    const estadoAPI = document.getElementById('api-estado'); // Párrafo que indica el estado de carga de la API
    if (!gridRutinas || !gridNutricion) return; // Si no están los contenedores, sale de la función

    // 1. Rutinas desde JSON local con respaldo en memoria
    let rutinas = FALLBACK_CATALOGO.rutinas; // Inicializa con las rutinas de respaldo
    try {
        const resLocal = await fetch('data/fitzone.json'); // Solicita el archivo JSON local
        if (resLocal.ok) {
            const jsonLocal = await resLocal.json(); // Convierte la respuesta a objeto JS
            if (Array.isArray(jsonLocal.rutinas)) rutinas = jsonLocal.rutinas; // Si trae un arreglo "rutinas", lo usa
        }
    } catch {
        // Mantiene rutinas fallback si se ejecuta sin servidor HTTP
    }

    // Genera una tarjeta HTML por cada rutina y las une en el contenedor
    gridRutinas.innerHTML = rutinas.map(r => `
        <article class="tarjeta-api">
            <h4>${escaparHTML(r.titulo)}</h4>
            <p class="api-badge">${escaparHTML(r.nivel)} · ${escaparHTML(r.duracion)}</p>
            <p>${escaparHTML(r.enfoque)}</p>
        </article>
    `).join('');

    // 2. Consumo de API pública JSON (DummyJSON Recipes)
    try {
        const resAPI = await fetch('https://dummyjson.com/recipes/tag/Chicken?limit=3&select=id,name,caloriesPerServing,prepTimeMinutes,difficulty'); // Pide 3 recetas en JSON a la API externa
        if (!resAPI.ok) throw new Error(`HTTP ${resAPI.status}`); // Si la API responde con error HTTP, lanza una excepción
        const data = await resAPI.json(); // Convierte la respuesta JSON a objeto JS
        const recetas = Array.isArray(data.recipes) ? data.recipes : []; // Obtiene el arreglo de recetas de forma segura

        // Dibuja una tarjeta por cada receta devuelta por la API
        gridNutricion.innerHTML = recetas.map(rec => `
            <article class="tarjeta-api">
                <h4>${escaparHTML(rec.name)}</h4>
                <p class="api-badge">${rec.caloriesPerServing} kcal · ${rec.prepTimeMinutes} min</p>
                <p>Dificultad: ${escaparHTML(rec.difficulty)} · Recomendado para recuperación muscular.</p>
            </article>
        `).join('');

        // Actualiza el texto de estado indicando que la carga en vivo fue exitosa
        if (estadoAPI) {
            estadoAPI.textContent = 'Datos nutricionales cargados en vivo desde API JSON (dummyjson.com).'; // Mensaje de éxito
        }
    } catch {
        // Si falla la conexión con la API externa, avisa y muestra una sugerencia local de respaldo
        if (estadoAPI) {
            estadoAPI.textContent = 'No se pudo conectar a la API externa; mostrando sugerencias locales de respaldo.'; // Mensaje de respaldo
        }
        // Inserta una tarjeta fija de respaldo para no dejar la sección vacía
        gridNutricion.innerHTML = `
            <article class="tarjeta-api">
                <h4>Bowl de Pollo Alto en Proteína</h4>
                <p class="api-badge">420 kcal · 20 min</p>
                <p>Ideal para recuperación post-entrenamiento.</p>
            </article>
        `;
    }
}

// Espera a que todo el documento HTML termine de cargarse antes de ejecutar la lógica de cada página
document.addEventListener('DOMContentLoaded', () => {
    const pagina = window.location.pathname.toLowerCase(); // Obtiene la ruta actual en minúsculas para saber en qué HTML estamos

    // Si el usuario está en iniciarSesion.html
    if (pagina.includes('iniciarsesion.html')) {
        saltarLoginSiAutenticado(); // Redirige automáticamente si ya había iniciado sesión

        const form = document.querySelector('.login-form'); // Busca el formulario de login
        if (form) {
            form.noValidate = true; // Desactiva los globos nativos del navegador para usar validaciones propias en JS
            form.addEventListener('submit', iniciarSesion); // Conecta el envío del formulario con iniciarSesion()
        }

        const socialBtns = document.querySelectorAll('.social-icon'); // Selecciona los botones sociales (G y f)
        const feedback = document.getElementById('login-feedback'); // Selecciona el área de mensajes del login
        // Asigna aviso demostrativo al hacer clic en los botones sociales
        socialBtns.forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault(); // Evita recargar la página
                mostrarMensajeDOM(feedback, 'El acceso con redes sociales está en modo demostrativo; usa un correo de prueba.', 'error'); // Muestra aviso
            });
        });

    // Si el usuario está en crearCuenta.html
    } else if (pagina.includes('crearcuenta.html')) {
        saltarLoginSiAutenticado(); // Redirige si ya tiene sesión activa

        const form = document.querySelector('.login-form'); // Busca el formulario de registro
        if (form) {
            form.noValidate = true; // Desactiva validación nativa HTML para mostrar mensajes propios
            form.addEventListener('submit', registrarCuenta); // Conecta el envío con registrarCuenta()
        }

    // Si el usuario está en administrador.html
    } else if (pagina.includes('administrador.html')) {
        const sesion = verificarAcceso('admin'); // Verifica que haya sesión con rol 'admin'
        inicializarVistaPerfil(sesion, true); // Carga la vista de perfil en modo administrador (true)

        const btnsCerrar = document.querySelectorAll('.menu-logout, .btn-logout-header'); // Selecciona botones de cerrar sesión
        btnsCerrar.forEach(btn => btn.addEventListener('click', cerrarSesion)); // Les conecta la función cerrarSesion()

    // Si el usuario está en perfilEntrenador.html
    } else if (pagina.includes('perfilentrenador.html')) {
        const sesion = verificarAcceso('entrenador'); // Verifica que el usuario sea 'entrenador' o 'admin'
        if (sesion) {
            const tituloHero = document.querySelector('.entrenador-hero-overlay h1'); // Busca el título principal del banner
            if (tituloHero && sesion.nombre) {
                tituloHero.textContent = `PANEL DE ${sesion.nombre.toUpperCase()}`; // Personaliza el título con el nombre del entrenador
            }
        }

        const btnsCerrar = document.querySelectorAll('.btn-logout-header, header a[href="iniciarSesion.html"]'); // Busca enlaces/botones de salida
        btnsCerrar.forEach(btn => btn.addEventListener('click', cerrarSesion)); // Les conecta cerrarSesion()

    // Si el usuario está en perfil.html
    } else if (pagina.includes('perfil.html')) {
        const sesion = verificarAcceso('cliente'); // Verifica que el usuario tenga sesión de 'cliente' (o 'admin')
        inicializarVistaPerfil(sesion, false); // Carga la vista de perfil en modo cliente (false)

        const btnCerrar = document.querySelector('.menu-logout'); // Busca el enlace "Cerrar sesión" del sidebar
        if (btnCerrar) btnCerrar.addEventListener('click', cerrarSesion); // Le conecta cerrarSesion()

    // Si el usuario está en planes.html
    } else if (pagina.includes('planes.html')) {
        inicializarPlanes(); // Activa los botones de suscripción a los planes

    // Si el usuario está en contactos.html
    } else if (pagina.includes('contactos.html')) {
        inicializarContacto(); // Activa la validación y envío del formulario de contacto

    // Si el usuario está en entrenadores.html
    } else if (pagina.includes('entrenadores.html')) {
        inicializarEntrenadores(); // Activa el catálogo y la ventana modal de entrenadores

    // Si el usuario está en masServicios.html
    } else if (pagina.includes('masservicios.html')) {
        inicializarServiciosAPI(); // Carga las rutinas y sugerencias nutricionales
    }
});
