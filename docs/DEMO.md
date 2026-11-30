# Entrega y demo en vivo · RutaClara

Lista de entrega del Proyecto Final y guion de la demostración en vivo (paso 8.4).

## 1. Qué se entrega

El enunciado (PF 2026, «6. Entregables») pide cuatro cosas. No fija formato ni plataforma: revisar las instrucciones de la tarea en el aula virtual (archivo único, tamaño, nombre).

| Entregable | Qué se sube | Estado |
|---|---|---|
| 1 · MVP funcional | Se accede por el repositorio (el README explica cómo correrlo con Expo Go) y se muestra en la demo en vivo | ✅ |
| 2 · PPT | La presentación descargada en **PDF** (y en **.pptx** si piden PowerPoint) | ✅ [presentación](https://claude.ai/artifact/5BEkvJMrYegnFMSVrpU8qa) |
| 3 · Repositorio o acceso | https://github.com/yimy322/ruta-clara | ✅ |
| 4 · Demostración | En vivo, con el iPhone (§3) | Se presenta en clase |

La evidencia de pruebas va dentro del repositorio (`docs/PRUEBAS.md`, `docs/USABILIDAD.md`) y de la PPT (diapositivas 12 y 13).

### Antes de subir
- [ ] Último commit subido: `git status` limpio y `git push`.
- [ ] El repo es **público**: abrir el link en una ventana de incógnito.
- [ ] El README se ve bien en GitHub: capturas, tabla y diagrama.
- [ ] PPT descargada en PDF; revisar que ninguna diapositiva tenga texto cortado.
- [ ] Si se comparte el link de la presentación en vez del archivo, activar el acceso en el menú **Share** (es privada por defecto).
- [ ] Nombre del archivo, p. ej. `RutaClara_PF_FloresHilares.pdf`, o el formato que pida el aula virtual.

### Comentario de entrega (para pegar)
> Proyecto Final IHC · RutaClara, de Yimy Jhon Flores Hilares.
> - **MVP:** app para iPhone (Expo + Supabase + IA con Gemini). Se presenta en vivo; las instrucciones para correrla están en el README.
> - **Repositorio:** https://github.com/yimy322/ruta-clara
> - **PPT:** adjunta en PDF.
> - **Evidencia de pruebas:** `docs/PRUEBAS.md` (49/49 casos) y `docs/USABILIDAD.md` (evaluación por inspección, 7 hallazgos corregidos).

## 2. Preparación de la demo (el día anterior y 15 min antes)

- [ ] iPhone con batería y datos móviles; la laptop en la misma red wifi (o con el hotspot del iPhone).
- [ ] `npx expo start` corriendo; la app abierta en Expo Go en **Inicio**, con la sesión iniciada.
- [ ] Perfil → Desarrollo → **Ver datos**:
  - «Usar ubicación de prueba» encendido;
  - **Probar** la conexión;
  - **Refrescar** los datos de demo, para que los reportes digan «hace X min». El cron `refrescar-demo` también lo hace cada 30 min.
- [ ] Cuota de IA disponible: no hacer más de 30 pruebas de IA ese día.
- [ ] Borrar la alerta de ensayo de las 7:30 si existe, para crearla en vivo.
- [ ] Notificaciones y sonido activados; modo de concentración «Demo» activo (solo deja pasar Expo Go, así no aparecen avisos de otras apps).
- [ ] Brillo alto, y el iPhone proyectado o con la cámara del aula, si se puede.
- [ ] La presentación abierta en la laptop, en la diapositiva 14 («Demo en vivo»).

### Compartir el iPhone en Zoom (PC con Fedora)
Zoom en Linux no ofrece «Compartir iPhone por AirPlay», así que la pantalla del iPhone se refleja en la PC con **UxPlay** y se comparte esa ventana.

- [ ] Instalado una vez: `sudo dnf install uxplay` y el FFmpeg completo de RPM Fusion (`sudo dnf swap ffmpeg-free ffmpeg --allowerasing`). Sin este último la imagen sale con píxeles de colores.
- [ ] En la PC: `uxplay -n "RutaClara-PC" -nh -avdec -s 3840x2160` (si se traba, `-s 2560x1440`).
- [ ] En el iPhone, en el mismo wifi que la PC: Centro de control → **Duplicar pantalla** → RutaClara-PC.
- [ ] En Zoom: Compartir pantalla → la ventana de UxPlay, maximizada, sin «Optimizar para video».
- [ ] Al terminar: Duplicar pantalla → Detener, y Ctrl+C en la terminal.
- Si UxPlay falla: unir el iPhone a la reunión con la app Zoom (sin audio, para evitar eco) y usar Compartir → Pantalla.

**Plan B:**
- **Sin wifi:** usar el hotspot del iPhone.
- **Sin internet:** mostrar el reporte sin conexión (la cola lo envía al volver la red) y las capturas de la PPT.
- **IA ocupada o sin cuota:** mostrar el aviso con el camino «Reportar paso a paso»; también es diseño, la app no se bloquea.

## 3. Guion (5 a 7 minutos)

| # | Qué hacer en el iPhone | Qué decir | Qué muestra |
|---|---|---|---|
| 1 | **Inicio:** mostrar el mapa, el punto azul, las burbujas amarillas y la tarjeta «Cerca de ti» | «Al abrir, ya sé qué paradero tengo cerca y qué carros vienen.» | Mapa real (Apple Maps), tiempo real, código de color |
| 2 | «¿A dónde vas?» → escribir «Jokey» → tocar «Jockey Plaza» | «Tolera errores de escritura y resalta lo que coincide.» | Prevención de errores (H5), reconocer antes que recordar (H6) |
| 3 | En **Rutas**, señalar la recomendada y el mini-mapa → tocar **La 50** | «Comparo por tiempo y precio; la mejor opción está resaltada.» | Visibilidad del estado (H1) |
| 4 | «Tomar esta ruta · Ver en vivo» → esperar «¡Tu carro está llegando!» → «Ya subí al carro» → activar «Avísame para bajar» | «Sigo la unidad en vivo y la app me avisa un paradero antes de bajar, también con la app en segundo plano.» | Notificaciones locales, uso con una mano |
| 5 | Dejar que llegue: «¡Llegaste a tu destino!» → Cerrar | «Al final puedo valorar el viaje y sumar puntos.» | Cierre del flujo 1 |
| 6 | **Reportar** → «Ubicación de combi» → La 50 → «Lleno» → Continuar → arrastrar el mapa → «Confirmar y enviar» | «Reportar toma tres pasos; el pin se arrastra en el mapa real. Los reportes son anónimos.» | Colaboración, mapa interactivo, tiempo real (Supabase Realtime) |
| 7 | **Reportar** → «Con tus palabras» → dictar con el micrófono: «La 50 viene llena y chanteando» → «Armar reporte» | «Con voz o texto, la IA arma el reporte y marca las opciones; yo reviso y confirmo.» | **IA** + **voz**; la IA propone y el usuario decide |
| 8 | Favoritos → «Crear alerta con tus palabras» → «Avísame para ir al Jockey a las 7:30 de lunes a viernes» → «Preparar» → revisar → «Guardar alerta» | «El asistente es un agente: entiende el pedido, decide si buscar rutas o crear una alerta y la deja lista.» | **Agente de IA**, control del usuario (H3) |
| 9 | Inicio → chip **Seguridad** | «Los reportes de seguridad forman zonas de riesgo; el rojo se usa solo para seguridad.» | Diseño inclusivo, código de color. **No abrir la alerta urgente ni tocar «Llamar»** |
| 10 | Perfil → ⚙ → Accesibilidad → subir «Tamaño del texto» y activar «Alto contraste» → volver a Inicio → apagarlos | «Se adapta a quien lo usa bajo el sol o con baja visión, en toda la app.» | Accesibilidad (texto al 200 %, contraste 7:1) |

**Cierre (15 s):** «Es un MVP real: Expo en el iPhone, Supabase como backend y Gemini para la IA. Pasa 49 de 49 pruebas y corregí los 7 problemas de usabilidad que encontré. El código está en GitHub.»

> **Nunca tocar «Llamar»** en la alerta urgente: el 105 es la central real de la PNP. Si se abre, tocar **«Ahora no»**.

## 4. Preguntas probables y respuestas cortas

| Pregunta | Respuesta |
|---|---|
| ¿Los carros son reales? | Las líneas, paraderos y reportes son datos de prueba en Supabase; el movimiento de las unidades y el tiempo estimado se simulan. Los reportes que hacen los usuarios sí son reales y llegan en tiempo real. |
| ¿Quién registra los paraderos? | Nadie desde la app: son un catálogo en Supabase (tabla `paraderos`, solo lectura para la app), cargado con datos de prueba. Los usuarios los marcan como favoritos, reportan la espera y crean alertas. En una versión real vendrían de datos abiertos (ATU u OpenStreetMap), con propuestas de los pasajeros revisadas antes de publicarse. |
| ¿Por qué Gemini? | Tiene un plan gratuito, como pidió el curso. Corre detrás de una Edge Function: la clave nunca está en la app, hay un límite de 30 usos por día y las respuestas se validan en el servidor. |
| ¿Qué pasa si la IA se equivoca? | Solo propone: abre el paso de siempre con las opciones marcadas y el usuario confirma o corrige. Si no entiende, ofrece el camino paso a paso. |
| ¿Por qué es un agente? | Interpreta el pedido, decide entre dos acciones (buscar rutas o crear una alerta) y la ejecuta abriendo la pantalla con los datos llenos. |
| ¿Y la privacidad? | Los reportes se publican sin nombre; la base usa seguridad por filas (RLS); se puede desactivar o eliminar la cuenta con 30 días de gracia; la IA pide no escribir datos personales. |
| ¿Probaron con usuarios? | No conseguí participantes, así que hice una evaluación por inspección (recorrido cognitivo + heurísticas de Nielsen) y corregí los 7 hallazgos. La prueba con 3–5 usuarios y el SUS están preparados como trabajo futuro. |
| ¿Funciona en Android? | Expo es multiplataforma, pero el MVP se diseñó y probó en iPhone, la modalidad elegida. |
| ¿Por qué no está publicada en la App Store? | El MVP corre en Expo Go; publicarla requiere una cuenta de desarrollador y una compilación propia. Queda como trabajo futuro, junto con las notificaciones push. |
