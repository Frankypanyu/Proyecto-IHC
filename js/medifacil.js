/* Lógica de MediFácil.
   Datos que se guardan en el navegador (con js/datos.js):
     recordatorios: [{ id, para, nombre, dosis, hora: "16:00", dias: [1, 3, 5] }]
                    (dias: 0 = domingo ... 6 = sábado; si no tiene "dias", toca todos los días)
     tomas:         { "2026-12-20": { idRecordatorio: "09:05" } }   (qué se tomó cada día y a qué hora)
     avisados:      { "2026-12-20": { idRecordatorio: true } }      (para no repetir la alerta)
     pospuestos:    { idRecordatorio: milisegundos }                (botón "Posponer 10 minutos") */

(function () {
  const DIEZ_MINUTOS = 10 * 60 * 1000;
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto',
    'septiembre', 'octubre', 'noviembre', 'diciembre'];

  // ---------- Fechas y horas ----------
  function dosDigitos(n) { return String(n).padStart(2, '0'); }
  function claveDeHoy() {
    const d = new Date();
    return d.getFullYear() + '-' + dosDigitos(d.getMonth() + 1) + '-' + dosDigitos(d.getDate());
  }
  function horaActual() {
    const d = new Date();
    return dosDigitos(d.getHours()) + ':' + dosDigitos(d.getMinutes());
  }
  // "16:00" -> "4:00 PM". El Figma decía "16:00 PM"; usamos el formato de 12 horas que se lee en el celular.
  function horaBonita(hhmm) {
    const partes = hhmm.split(':').map(Number);
    const sufijo = partes[0] < 12 ? 'AM' : 'PM';
    const hora12 = partes[0] % 12 === 0 ? 12 : partes[0] % 12;
    return hora12 + ':' + dosDigitos(partes[1]) + ' ' + sufijo;
  }
  // ¿Le toca esta pastilla hoy? Los recordatorios viejos sin "dias" tocan todos los días.
  function tocaHoy(r) {
    return !r.dias || r.dias.indexOf(new Date().getDay()) !== -1;
  }
  // [1, 3, 5] -> "lunes, miércoles y viernes"; los 7 días -> "todos los días". Empieza en lunes.
  function textoDias(r) {
    if (!r.dias || r.dias.length === 7) return 'todos los días';
    const orden = [1, 2, 3, 4, 5, 6, 0].filter(function (d) { return r.dias.indexOf(d) !== -1; });
    const nombres = orden.map(function (d) { return DIAS[d]; });
    if (nombres.length === 1) return 'solo los ' + nombres[0] + (nombres[0].endsWith('s') ? '' : 's');
    return nombres.slice(0, -1).join(', ') + ' y ' + nombres[nombres.length - 1];
  }
  function conMayuscula(texto) { return texto.charAt(0).toUpperCase() + texto.slice(1); }
  function textoFechaHoy() {
    const d = new Date();
    return 'Hoy, ' + DIAS[d.getDay()] + ' ' + d.getDate() + ' de ' + MESES[d.getMonth()];
  }

  // ---------- Datos ----------
  function recordatorios() { return Datos.leer('recordatorios', []); }
  function tomasDeHoy() { return Datos.leer('tomas', {})[claveDeHoy()] || {}; }

  function guardarToma(id, hora) {
    const tomas = Datos.leer('tomas', {});
    const hoy = claveDeHoy();
    tomas[hoy] = tomas[hoy] || {};
    if (hora) { tomas[hoy][id] = hora; } else { delete tomas[hoy][id]; }
    Datos.guardar('tomas', tomas);
    // El historial (H9) necesita el nombre aunque luego se borre o edite el recordatorio.
    const r = recordatorios().find(function (x) { return x.id === id; });
    if (r) {
      const nombres = Datos.leer('nombresTomas', {});
      nombres[id] = nombreCompleto(r);
      Datos.guardar('nombresTomas', nombres);
    }
  }

  // La primera vez se cargan los dos ejemplos del Figma, para que la app no se vea vacía en la demo.
  function cargarEjemplosSiEsLaPrimeraVez() {
    if (Datos.leer('iniciada', false)) return;
    Datos.guardar('recordatorios', [
      { id: 'r1', para: 'Presión Arterial', nombre: 'Carvedilol', dosis: '25 mg', hora: '16:00' },
      { id: 'r2', para: '', nombre: 'Paracetamol', dosis: '500 mg', hora: '09:00' }
    ]);
    guardarToma('r2', '09:00');
    Datos.guardar('iniciada', true);
  }

  // "Presión Arterial - Carvedilol 25 mg", igual que la tarjeta del Figma.
  function nombreCompleto(r) {
    const pastilla = (r.nombre + ' ' + (r.dosis || '')).trim();
    return r.para ? r.para + ' - ' + pastilla : pastilla;
  }
  function nombreCorto(r) { return (r.nombre + ' ' + (r.dosis || '')).trim(); }

  // ---------- Ayudantes de pantalla ----------
  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }
  function icono(nombre) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(svgNS, 'use');
    use.setAttribute('href', '#icono-' + nombre);
    svg.appendChild(use);
    return svg;
  }

  // ---------- Pantalla de inicio ----------
  function tarjetaActiva(r) {
    const li = crear('li', 'recordatorio');
    const atrasada = r.hora <= horaActual();
    if (atrasada) li.classList.add('atrasada');

    // La flecha verde del Figma, ahora con el texto "Ya la tomé" (H3: la flecha sola no decía qué hacía).
    // Tocarla (o deslizar la tarjeta a la derecha) marca la pastilla como tomada.
    const flecha = crear('button', 'flecha');
    flecha.type = 'button';
    flecha.setAttribute('aria-label', 'Ya la tomé: ' + nombreCompleto(r));
    flecha.appendChild(icono('flecha'));
    const textoFlecha = crear('span', 'texto-flecha', 'Ya la tomé');
    textoFlecha.setAttribute('aria-hidden', 'true');
    flecha.appendChild(textoFlecha);
    flecha.addEventListener('click', function () { marcarTomada(r); });

    const cuerpo = crear('div', 'cuerpo');
    const hora = crear('span', 'hora');
    hora.appendChild(icono('reloj'));
    hora.appendChild(document.createTextNode(horaBonita(r.hora)));
    cuerpo.appendChild(crear('span', 'nombre', nombreCompleto(r)));
    // Si no es de todos los días, los días se ven en la tarjeta: así no hay que ir al menú a revisarlos
    // (prueba con usuarios: Liliana e Ines buscaron el resumen de días en el menú).
    if (r.dias && r.dias.length < 7) cuerpo.appendChild(crear('span', 'dias-tarjeta', conMayuscula(textoDias(r))));
    // El estado va en texto y no solo con color (Do's and Don'ts de DESIGN.md).
    cuerpo.appendChild(crear('span', 'estado', atrasada ? 'Ya es hora de tomarla' : 'Pendiente'));

    li.appendChild(flecha);
    li.appendChild(cuerpo);
    li.appendChild(hora);
    // Resaltamos la pastilla recién guardada, para que se vea dónde quedó.
    if (r.id === recienGuardado) li.classList.add('recien');
    activarDeslizar(li, cuerpo, r);
    return li;
  }

  // Deslizar la tarjeta hacia la derecha (como sugiere la flecha del Figma) también la marca.
  function activarDeslizar(li, cuerpo, r) {
    let inicioX = null;
    cuerpo.addEventListener('pointerdown', function (e) { inicioX = e.clientX; cuerpo.setPointerCapture(e.pointerId); });
    cuerpo.addEventListener('pointermove', function (e) {
      if (inicioX === null) return;
      const dx = Math.max(0, e.clientX - inicioX);
      cuerpo.style.transform = 'translateX(' + dx + 'px)';
    });
    function soltar(e) {
      if (inicioX === null) return;
      const dx = e.clientX - inicioX;
      inicioX = null;
      cuerpo.style.transform = '';
      if (dx > li.offsetWidth * 0.4) marcarTomada(r);
      // Un toque sin deslizar no marca nada, pero explica qué hacer
      // (prueba con usuarios: Ana tocó la tarjeta en vez del botón verde).
      else if (Math.abs(dx) < 10) mostrarAviso('Para marcarla, toca el botón verde "Ya la tomé".');
    }
    cuerpo.addEventListener('pointerup', soltar);
    cuerpo.addEventListener('pointercancel', function () { inicioX = null; cuerpo.style.transform = ''; });
  }

  function tarjetaTomada(r, hora) {
    const li = crear('li');
    li.appendChild(crear('p', 'tomada-hora', 'Tomada a las ' + horaBonita(hora)));
    const caja = crear('div', 'tomada');
    caja.appendChild(crear('span', 'nombre', nombreCompleto(r)));
    caja.appendChild(icono('visto'));
    const deshacer = crear('button', 'enlace deshacer', 'No la tomé, deshacer');
    deshacer.type = 'button';
    deshacer.addEventListener('click', function () {
      guardarToma(r.id, null);
      pintarInicio();
      mostrarAviso(nombreCorto(r) + ' volvió a Recordatorios Activos.');
    });
    caja.appendChild(deshacer);
    li.appendChild(caja);
    return li;
  }

  function pintarInicio() {
    document.getElementById('fecha-hoy').textContent = textoFechaHoy();
    const tomas = tomasDeHoy();
    // En Inicio solo salen las pastillas que tocan hoy.
    const todos = recordatorios().filter(tocaHoy).sort(function (a, b) { return a.hora.localeCompare(b.hora); });
    const activos = todos.filter(function (r) { return !tomas[r.id]; });
    const tomados = todos.filter(function (r) { return tomas[r.id]; });

    const listaActivos = document.getElementById('lista-activos');
    listaActivos.replaceChildren.apply(listaActivos, activos.map(tarjetaActiva));
    document.getElementById('sin-activos').hidden = activos.length > 0;

    const listaTomadas = document.getElementById('lista-tomadas');
    listaTomadas.replaceChildren.apply(listaTomadas, tomados.map(function (r) { return tarjetaTomada(r, tomas[r.id]); }));
    document.getElementById('sin-tomadas').hidden = tomados.length > 0;
  }

  function marcarTomada(r) {
    guardarToma(r.id, horaActual());
    cerrarAlerta();
    pintarInicio();
    pintarMenu();
    mostrarAviso('¡Muy bien! Tomaste ' + nombreCorto(r) + '.', function () {
      guardarToma(r.id, null);
      pintarInicio();
    });
  }

  // ---------- Aviso corto con "Deshacer" ----------
  let temporizadorAviso = null;
  function mostrarAviso(texto, alDeshacer) {
    const aviso = document.getElementById('aviso');
    const boton = document.getElementById('aviso-deshacer');
    document.getElementById('aviso-texto').textContent = texto;
    boton.hidden = !alDeshacer;
    boton.onclick = function () {
      aviso.hidden = true;
      if (alDeshacer) alDeshacer();
    };
    aviso.hidden = false;
    clearTimeout(temporizadorAviso);
    // 8 segundos: tiempo suficiente para leer con calma (COGA: no apurar al usuario).
    temporizadorAviso = setTimeout(function () { aviso.hidden = true; }, 8000);
  }

  // ---------- Confirmación al guardar (se queda en Inicio hasta salir de la pantalla) ----------
  // Prueba con usuarios: Ana no vio confirmación al volver y Liliana e Ines fueron al menú a revisar lo guardado.
  let recienGuardado = null;
  function mostrarConfirmacion(texto) {
    document.getElementById('confirmacion-texto').textContent = texto;
    document.getElementById('confirmacion').hidden = false;
  }
  function ocultarConfirmacion() {
    document.getElementById('confirmacion').hidden = true;
    recienGuardado = null;
  }

  // ---------- Agregar recordatorio ----------
  function marcarError(idCampo, idError, hayError) {
    document.getElementById(idCampo).setAttribute('aria-invalid', hayError ? 'true' : 'false');
    document.getElementById(idError).classList.toggle('visible', hayError);
  }

  function prepararFormulario() {
    const form = document.getElementById('form-agregar');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nombre = form.nombre.value.trim();
      const hora = horaDelFormulario(form);
      const dias = diasElegidos(form);
      marcarError('campo-nombre', 'error-nombre', !nombre);
      marcarError('campo-hora', 'error-hora', !hora);
      document.getElementById('error-dias').classList.toggle('visible', dias.length === 0);
      if (!nombre) { form.nombre.focus(); return; }
      if (!hora) { (form.horaNumero.value ? form.querySelector('input[name="periodo"]') : form.horaNumero).focus(); return; }
      if (dias.length === 0) { form.querySelector('input[name="dia"]').focus(); return; }

      const lista = recordatorios();
      const nuevo = { id: editandoId || 'r' + Date.now(), para: form.para.value.trim(), nombre: nombre, dosis: form.dosis.value.trim(), hora: hora, dias: dias };
      const eraEdicion = !!editandoId;
      if (eraEdicion) {
        // Editar (H7): reemplazamos el recordatorio con el mismo id, así sus tomas de hoy se mantienen.
        const i = lista.findIndex(function (x) { return x.id === editandoId; });
        lista[i] = nuevo;
      } else {
        lista.push(nuevo);
      }
      Datos.guardar('recordatorios', lista);
      editandoId = null;
      // Si la hora ya pasó hoy, no lanzamos la alerta de golpe: se avisa desde el próximo día que toque.
      if (hora <= horaActual()) marcarAvisado(nuevo.id);
      formularioNuevo();
      recienGuardado = nuevo.id;
      irA('inicio');
      pintarInicio();
      mostrarConfirmacion((eraEdicion ? 'Guardaste los cambios: ' : 'Guardado: ') + nombreCorto(nuevo) + '. Te avisaremos ' +
        textoDias(nuevo) + ' a las ' + horaBonita(hora) + '.' + (tocaHoy(nuevo) ? '' : ' Hoy no te toca, por eso no sale en la lista.'));
    });
  }

  // Deja el formulario vacío, para agregar uno nuevo.
  function formularioNuevo() {
    const form = document.getElementById('form-agregar');
    form.reset();
    document.getElementById('dias-semana').hidden = true;
    document.getElementById('titulo-form').textContent = 'Agregar Recordatorio';
    document.getElementById('boton-guardar').textContent = 'Guardar recordatorio';
    pintarResumen();
    formularioAlAbrir = estadoFormulario();
  }

  // Llena el formulario con un recordatorio guardado, para corregirlo (H7).
  function formularioEditar(r) {
    const form = document.getElementById('form-agregar');
    form.reset();
    form.para.value = r.para || '';
    form.nombre.value = r.nombre;
    form.dosis.value = r.dosis || '';
    ponerHora(form, r.hora);
    const todos = !r.dias || r.dias.length === 7;
    form.querySelector('input[name="frecuencia"][value="' + (todos ? 'todos' : 'algunos') + '"]').checked = true;
    form.querySelectorAll('input[name="dia"]').forEach(function (c) {
      c.checked = !todos && r.dias.indexOf(Number(c.value)) !== -1;
    });
    document.getElementById('dias-semana').hidden = todos;
    document.getElementById('titulo-form').textContent = 'Editar Recordatorio';
    document.getElementById('boton-guardar').textContent = 'Guardar cambios';
    pintarResumen();
    formularioAlAbrir = estadoFormulario();
  }

  // ---------- Hora en tres partes: hora (1 a 12), minutos y AM/PM ----------
  // Devuelve "HH:MM" en 24 horas (como se guarda), o '' si falta la hora o el AM/PM.
  function horaDelFormulario(form) {
    const periodo = form.querySelector('input[name="periodo"]:checked');
    if (!form.horaNumero.value || !periodo) return '';
    let h = Number(form.horaNumero.value) % 12; // 12 AM = 0 h; 12 PM = 12 h
    if (periodo.value === 'PM') h += 12;
    return dosDigitos(h) + ':' + form.minutos.value;
  }
  // Pone "16:00" en el formulario como 4, 00 y PM.
  function ponerHora(form, hhmm) {
    const partes = hhmm.split(':');
    const h = Number(partes[0]);
    form.horaNumero.value = String(h % 12 === 0 ? 12 : h % 12);
    // Si el minuto guardado no está en la lista (por ejemplo 07), lo agregamos para no perderlo.
    if (!form.minutos.querySelector('option[value="' + partes[1] + '"]') &&
        !Array.from(form.minutos.options).some(function (o) { return o.text === partes[1]; })) {
      form.minutos.add(new Option(partes[1]));
    }
    form.minutos.value = partes[1];
    form.querySelector('input[name="periodo"][value="' + (h < 12 ? 'AM' : 'PM') + '"]').checked = true;
  }

  // ---------- Resumen antes de guardar y aviso al salir sin guardar ----------
  // Prueba con usuarios: Ana marcó los días pero no guardó; Julio dejó fuera el miércoles;
  // Liliana cerró el formulario por error.
  let formularioAlAbrir = '';
  function estadoFormulario() {
    const form = document.getElementById('form-agregar');
    return JSON.stringify([form.para.value, form.nombre.value, form.dosis.value, horaDelFormulario(form),
      form.horaNumero.value, form.frecuencia.value, diasElegidos(form)]);
  }
  function pintarResumen() {
    const form = document.getElementById('form-agregar');
    const resumen = document.getElementById('resumen-form');
    const nombre = form.nombre.value.trim();
    const hora = horaDelFormulario(form);
    const dias = diasElegidos(form);
    if (!nombre && !hora) { resumen.hidden = true; return; }
    const partes = [];
    if (nombre) partes.push(nombreCorto({ nombre: nombre, dosis: form.dosis.value.trim() }));
    if (dias.length) partes.push(textoDias({ dias: dias }));
    if (hora) partes.push('a las ' + horaBonita(hora));
    resumen.textContent = 'Vas a guardar: ' + partes.join(', ') + '. Todavía no está guardado: toca "' +
      document.getElementById('boton-guardar').textContent + '".';
    resumen.hidden = false;
  }

  // Devuelve los días elegidos: los 7 si es "Todos los días", o los que estén marcados.
  function diasElegidos(form) {
    if (form.frecuencia.value === 'todos') return [0, 1, 2, 3, 4, 5, 6];
    return Array.from(form.querySelectorAll('input[name="dia"]:checked')).map(function (c) { return Number(c.value); });
  }

  // ---------- Buscar ----------
  function pintarBusqueda() {
    const texto = document.getElementById('campo-buscar').value.trim().toLowerCase();
    const tomas = tomasDeHoy();
    const encontrados = recordatorios().filter(function (r) {
      return nombreCompleto(r).toLowerCase().indexOf(texto) !== -1;
    });
    const lista = document.getElementById('lista-busqueda');
    lista.replaceChildren.apply(lista, encontrados.map(function (r) {
      const li = crear('li', 'fila-lista');
      const dato = crear('div', 'dato');
      dato.appendChild(crear('strong', '', nombreCompleto(r)));
      const estadoHoy = !tocaHoy(r) ? 'Hoy no te toca' : (tomas[r.id] ? 'Ya la tomaste hoy' : 'Todavía no la tomas hoy');
      dato.appendChild(crear('span', '', conMayuscula(textoDias(r)) + ', ' + horaBonita(r.hora) + ' · ' + estadoHoy));
      li.appendChild(dato);
      return li;
    }));
    document.getElementById('sin-resultados').hidden = encontrados.length > 0 || texto === '';
  }

  // ---------- Menú: mis recordatorios ----------
  function pintarMenu() {
    const lista = document.getElementById('lista-todos');
    const todos = recordatorios().slice().sort(function (a, b) { return a.hora.localeCompare(b.hora); });
    lista.replaceChildren.apply(lista, todos.map(function (r) {
      const li = crear('li', 'fila-lista');
      const dato = crear('div', 'dato');
      dato.appendChild(crear('strong', '', nombreCompleto(r)));
      dato.appendChild(crear('span', '', conMayuscula(textoDias(r)) + ', ' + horaBonita(r.hora)));
      const editar = crear('button', 'boton', 'Editar');
      editar.type = 'button';
      editar.setAttribute('aria-label', 'Editar ' + nombreCompleto(r));
      editar.addEventListener('click', function () {
        editandoId = r.id;
        formularioEditar(r);
        irA('agregar');
      });
      const borrar = crear('button', 'boton peligro', 'Borrar');
      borrar.type = 'button';
      borrar.setAttribute('aria-label', 'Borrar ' + nombreCompleto(r));
      borrar.addEventListener('click', function () {
        // Pedimos confirmación porque borrar no se puede deshacer (prevención de errores, Nielsen 5).
        if (!confirm('¿Borrar el recordatorio de ' + nombreCorto(r) + '?')) return;
        Datos.guardar('recordatorios', recordatorios().filter(function (x) { return x.id !== r.id; }));
        pintarMenu();
        pintarInicio();
        mostrarAviso('Borraste el recordatorio de ' + nombreCorto(r) + '.');
      });
      const botones = crear('div', 'botones');
      botones.appendChild(editar);
      botones.appendChild(borrar);
      li.appendChild(dato);
      li.appendChild(botones);
      return li;
    }));
    document.getElementById('sin-recordatorios').hidden = todos.length > 0;
    pintarEstadoAvisos();
  }

  // ---------- Historial de 7 días (H9) ----------
  function pintarHistorial() {
    const tomas = Datos.leer('tomas', {});
    const nombres = Datos.leer('nombresTomas', {});
    const actuales = recordatorios();
    const contenedor = document.getElementById('lista-historial');
    const bloques = [];
    for (let atras = 0; atras < 7; atras++) {
      const d = new Date();
      d.setDate(d.getDate() - atras);
      const clave = d.getFullYear() + '-' + dosDigitos(d.getMonth() + 1) + '-' + dosDigitos(d.getDate());
      const titulo = (atras === 0 ? 'Hoy, ' : atras === 1 ? 'Ayer, ' : '') + DIAS[d.getDay()] + ' ' + d.getDate() + ' de ' + MESES[d.getMonth()];
      const bloque = crear('div', 'dia-historial');
      bloque.appendChild(crear('h3', '', conMayuscula(titulo)));
      const delDia = tomas[clave] || {};
      const ids = Object.keys(delDia).sort(function (a, b) { return delDia[a].localeCompare(delDia[b]); });
      if (ids.length === 0) {
        bloque.appendChild(crear('p', 'vacio', 'No marcaste pastillas este día.'));
      } else {
        const ul = crear('ul', 'lista');
        ids.forEach(function (id) {
          const r = actuales.find(function (x) { return x.id === id; });
          const li = crear('li', 'fila-lista');
          const dato = crear('div', 'dato');
          dato.appendChild(crear('strong', '', nombres[id] || (r ? nombreCompleto(r) : 'Pastilla borrada')));
          dato.appendChild(crear('span', '', 'Tomada a las ' + horaBonita(delDia[id])));
          li.appendChild(dato);
          ul.appendChild(li);
        });
        bloque.appendChild(ul);
      }
      bloques.push(bloque);
    }
    contenedor.replaceChildren.apply(contenedor, bloques);
  }

  function pintarEstadoAvisos() {
    const estado = document.getElementById('estado-avisos');
    const boton = document.getElementById('boton-avisos');
    if (!('Notification' in window)) {
      estado.textContent = 'Este navegador no permite avisos. Deja la app abierta para ver la alerta.';
      boton.hidden = true;
    } else if (Notification.permission === 'granted') {
      estado.textContent = 'Activados. Deja la app abierta en segundo plano.';
      boton.hidden = true;
    } else if (Notification.permission === 'denied') {
      estado.textContent = 'Están bloqueados. Actívalos en los ajustes del navegador.';
      boton.hidden = true;
    } else {
      boton.hidden = false;
    }
  }

  // Id del recordatorio que se está editando (null = agregando uno nuevo).
  let editandoId = null;

  // ---------- Alerta crítica ----------
  let alertaAbierta = null;

  function marcarAvisado(id) {
    const avisados = Datos.leer('avisados', {});
    const hoy = claveDeHoy();
    avisados[hoy] = avisados[hoy] || {};
    avisados[hoy][id] = true;
    Datos.guardar('avisados', { [hoy]: avisados[hoy] }); // solo guardamos el día de hoy
  }
  function yaAvisado(id) { return !!(Datos.leer('avisados', {})[claveDeHoy()] || {})[id]; }

  function abrirAlerta(r) {
    alertaAbierta = r;
    document.getElementById('alerta-pastilla').textContent = nombreCorto(r);
    document.body.scrollTop = 0; // dentro del marco de celular la alerta se ubica arriba del contenido
    document.getElementById('alerta').hidden = false;
    document.getElementById('alerta-tomar').focus();
    if (navigator.vibrate) navigator.vibrate([400, 200, 400]);
    sonar();
    // Si la app está en segundo plano y el permiso está dado, también sale como notificación del sistema.
    if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
      new Notification('Alerta Crítica · MediFácil', {
        body: 'Recordatorio Activo - Debes tomar ' + nombreCorto(r),
        icon: 'img/icono-192.png',
        requireInteraction: true
      });
    }
  }
  function cerrarAlerta() {
    alertaAbierta = null;
    document.getElementById('alerta').hidden = true;
  }

  // Un pitido corto con el audio del navegador (sin archivos de sonido).
  function sonar() {
    try {
      const Contexto = window.AudioContext || window.webkitAudioContext;
      const ctx = new Contexto();
      const osc = ctx.createOscillator();
      osc.frequency.value = 880;
      osc.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch (e) { /* si el navegador no deja sonar, la alerta igual se ve */ }
  }

  // Cada 20 segundos revisamos si llegó la hora de alguna pastilla que no se ha tomado.
  function revisarHoras() {
    if (alertaAbierta) return;
    const ahora = horaActual();
    const tomas = tomasDeHoy();
    const pospuestos = Datos.leer('pospuestos', {});
    const pendiente = recordatorios().find(function (r) {
      if (!tocaHoy(r) || tomas[r.id] || r.hora > ahora) return false;
      if (pospuestos[r.id]) return Date.now() >= pospuestos[r.id];
      return !yaAvisado(r.id);
    });
    if (pendiente) {
      marcarAvisado(pendiente.id);
      delete pospuestos[pendiente.id];
      Datos.guardar('pospuestos', pospuestos);
      abrirAlerta(pendiente);
    }
    pintarInicio(); // también actualiza "Ya es hora de tomarla" y la fecha si cambió el día
  }

  function prepararAlerta() {
    document.getElementById('alerta-tomar').addEventListener('click', function () {
      if (alertaAbierta) marcarTomada(alertaAbierta);
    });
    document.getElementById('alerta-luego').addEventListener('click', function () {
      const r = alertaAbierta;
      const pospuestos = Datos.leer('pospuestos', {});
      pospuestos[r.id] = Date.now() + DIEZ_MINUTOS;
      Datos.guardar('pospuestos', pospuestos);
      cerrarAlerta();
      mostrarAviso('Pospuesta. Te volvemos a avisar en 10 minutos.');
    });
  }

  // ---------- Arranque ----------
  document.addEventListener('DOMContentLoaded', function () {
    cargarEjemplosSiEsLaPrimeraVez();
    formularioNuevo();
    prepararFormulario();
    prepararAlerta();
    pintarInicio();
    pintarMenu();

    document.getElementById('campo-buscar').addEventListener('input', pintarBusqueda);
    // "Solo algunos días" muestra los 7 días para marcar; "Todos los días" los esconde.
    document.getElementById('form-agregar').addEventListener('change', function (e) {
      if (e.target.name === 'frecuencia') {
        document.getElementById('dias-semana').hidden = e.target.value !== 'algunos';
        document.getElementById('error-dias').classList.remove('visible');
      }
    });
    document.getElementById('form-agregar').addEventListener('input', pintarResumen);
    document.getElementById('form-agregar').addEventListener('change', pintarResumen);
    // Atajo: marca solo lunes, miércoles y viernes.
    document.getElementById('atajo-lmv').addEventListener('click', function () {
      document.querySelectorAll('#dias-semana input[name="dia"]').forEach(function (c) {
        c.checked = ['1', '3', '5'].indexOf(c.value) !== -1;
      });
      document.getElementById('error-dias').classList.remove('visible');
      pintarResumen();
    });
    // Si sale del formulario con datos sin guardar, preguntamos antes (prevención de errores, Nielsen 5).
    document.addEventListener('click', function (e) {
      const enlace = e.target.closest('a[href^="#/"]');
      if (!enlace || location.hash !== '#/agregar') return;
      if (estadoFormulario() === formularioAlAbrir) return;
      if (!confirm('Todavía no guardas este recordatorio. ¿Salir sin guardar?')) e.preventDefault();
    }, true);
    document.getElementById('boton-avisos').addEventListener('click', function () {
      Notification.requestPermission().then(pintarEstadoAvisos);
    });
    document.getElementById('boton-probar-alerta').addEventListener('click', function () {
      const primero = recordatorios().find(function (r) { return tocaHoy(r) && !tomasDeHoy()[r.id]; }) || recordatorios()[0];
      if (primero) abrirAlerta(primero);
      else mostrarAviso('Primero agrega un recordatorio.');
    });

    // Al entrar a una pantalla, la repintamos con los datos al día.
    window.addEventListener('hashchange', function () {
      if (location.hash === '#/buscar') { document.getElementById('campo-buscar').value = ''; pintarBusqueda(); }
      if (location.hash === '#/menu') pintarMenu();
      if (location.hash === '#/inicio' || location.hash === '') pintarInicio();
      else ocultarConfirmacion();
      if (location.hash === '#/historial') pintarHistorial();
      // Si no venimos de "Editar", el formulario empieza vacío; al salir del formulario se olvida la edición.
      if (location.hash === '#/agregar' && !editandoId) formularioNuevo();
      if (location.hash !== '#/agregar') editandoId = null;
      if (location.hash === '#/agregar') {
        marcarError('campo-nombre', 'error-nombre', false);
        marcarError('campo-hora', 'error-hora', false);
        document.getElementById('error-dias').classList.remove('visible');
      }
    });

    revisarHoras();
    setInterval(revisarHoras, 20000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) revisarHoras(); });
  });
})();
