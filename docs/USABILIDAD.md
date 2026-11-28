# Evaluación de usabilidad · RutaClara (MVP)

Evaluación básica de usabilidad del Proyecto Final. **No hubo participantes disponibles**, así que se usó una **evaluación por inspección**: un recorrido cognitivo de las tareas principales y una revisión con las 10 heurísticas de Nielsen, sobre las pantallas reales del MVP. La prueba con usuarios queda preparada como trabajo futuro (§6).

> **Regla ética:** aquí no hay participantes, tiempos, puntajes SUS ni citas simulados. Cada hallazgo sale de una pantalla real y el autor lo confirma o lo descarta en el iPhone.

## 1. Método

| Aspecto | Detalle |
|---|---|
| Técnicas | Recorrido cognitivo (Wharton et al.) de T1–T5 + evaluación heurística (10 heurísticas de Nielsen) |
| Objeto | App real en iPhone (Expo Go, SDK 58), con ubicación de prueba |
| Evaluador | El autor, con un primer análisis asistido por IA sobre el código de las pantallas; cada hallazgo se verifica en el iPhone |
| Severidad | Escala de Nielsen: 0 no es problema · 1 cosmético · 2 menor · 3 mayor · 4 catastrófico |
| Limitaciones | Sin usuarios reales; un solo evaluador, que además conoce el diseño (sesgo); no mide tiempos ni satisfacción. Por eso se complementa con la prueba con usuarios del §6 cuando sea posible |

**Las 4 preguntas del recorrido cognitivo**, en cada paso:
1. ¿El usuario intentará hacer esto?
2. ¿Ve el control?
3. ¿Asocia el control con lo que quiere?
4. ¿Entiende la respuesta de la app?

## 2. Recorrido cognitivo

Escenarios (los mismos de la prueba con usuarios):
- **T1:** ir al Jockey Plaza y seguir la combi hasta bajar.
- **T2:** reportar La 50.
- **T3:** alerta diaria a las 7:00 desde el Paradero Puente Nuevo.
- **T4:** reporte con tus palabras.
- **T5:** pedir al asistente un aviso para ir al trabajo a las 7:30.

✅ = las 4 preguntas se cumplen · ⚠️ = falla alguna (ver hallazgo). El recorrido describe la app **antes** de las mejoras del paso 8.2b; los ⚠️ ya están corregidos (§4).

### T1 · Ruta y viaje · 8 pasos
| # | Pantalla | Acción | | Nota |
|---|---|---|---|---|
| 1 | Inicio | Tocar «¿A dónde vas?» | ✅ | Buscador arriba, texto en forma de pregunta |
| 2 | Búsqueda | Escribir «Jockey» y elegir la sugerencia | ✅ | La coincidencia va en negrita; tolera errores de escritura |
| 3 | Resultados | Tocar la opción recomendada | ✅ | Ordenadas por tiempo, la recomendada resaltada |
| 4 | Detalle de ruta | «Tomar esta ruta · Ver en vivo» | ✅ | La etiqueta dice lo que va a pasar |
| 5 | Monitoreo en vivo | Esperar y tocar «Ya subí al carro» | ✅ | Tiempo que baja, «Actualizado hace…», aviso «¡Tu carro está llegando!» |
| 6 | A bordo | Activar «Avísame para bajar» | ✅ | Subtítulo «Vibra 1 paradero antes de…» |
| 7 | A bordo | Esperar a llegar | ✅ | Pasa sola a la pantalla final |
| 8 | Fin del viaje | Valorar o «Cerrar» | ✅ | «¡Llegaste a tu destino!» con resumen |

### T2 · Reportar una combi · 5 pasos
| # | Pantalla | Acción | | Nota |
|---|---|---|---|---|
| 1 | Inicio | Tocar «Reportar» (botón rojo) | ✅ | Siempre visible sobre el mapa |
| 2 | Panel de reporte | «Ubicación de combi» | ⚠️ | Ya aparece **marcado** antes de tocarlo (H4) → hallazgo 5 |
| 3 | Paso 1 de 3 | Elegir La 50 | ✅ | Sugiere la línea más probable; buscador por línea o empresa |
| 4 | Paso 2 de 3 | Estado (Lleno…) → «Continuar» | ✅ | Progreso visible («Paso 2 de 3 · La 50») |
| 5 | Paso 3 de 3 | Ajustar pin → «Confirmar y enviar» | ✅ | Chips de resumen con «Editar»; agradecimiento con puntos |

### T3 · Alerta diaria · 4 pasos
| # | Pantalla | Acción | | Nota |
|---|---|---|---|---|
| 1 | Inicio | Tocar la tarjeta «Cerca de ti» (Puente Nuevo) | ⚠️ | Funciona si el paradero es el cercano; si no, no hay buscador de paraderos (solo de destinos) → hallazgo 6 |
| 2 | Detalle de paradero | «Suscribirme a alertas del paradero» | ✅ | Etiqueta clara |
| 3 | Configurar alerta | Hora 7:00, días, minutos antes | ✅ | Ruta preelegida; error en línea si no hay días (E8) |
| 4 | Configurar alerta | «Guardar alerta» | ✅ | Toast «Alerta guardada»; se ve en Favoritos |

### T4 · Reporte con tus palabras (IA) · 5 pasos
| # | Pantalla | Acción | | Nota |
|---|---|---|---|---|
| 1 | Inicio | «Reportar» | ✅ | |
| 2 | Panel de reporte | «Con tus palabras» | ✅ | Ícono de mensaje; última opción del panel |
| 3 | Reporte con IA | Escribir o dictar → «Armar reporte» | ⚠️ | El teclado se abre solo y el botón está al pie, sin ajuste de teclado → hallazgo 2 |
| 4 | Paso 2 de 3 | Revisar las opciones marcadas → «Continuar» | ⚠️ | Dice «Paso 2 de 3» aunque se entró por otro camino; no avisa que la IA marcó las opciones → hallazgo 4 |
| 5 | Paso 3 de 3 | «Confirmar y enviar» | ✅ | El usuario confirma (decisión 72) |

### T5 · Asistente de viaje (IA) · 5 pasos
| # | Pantalla | Acción | | Nota |
|---|---|---|---|---|
| 1 | Inicio | Buscar dónde pedir un aviso | ⚠️ | El asistente solo está en la Búsqueda («¿A dónde vas?»); quien busca «alertas» va a la campana o a Favoritos → hallazgo 3 |
| 2 | Búsqueda | Chip «Con tus palabras» | ✅ | |
| 3 | Asistente | Escribir «Avísame para ir al trabajo a las 7:30» → «Preparar» | ⚠️ | Mismo problema de teclado que T4 → hallazgo 2 |
| 4 | Nueva alerta diaria | Revisar hora y días | ⚠️ | Sin paraderos ni líneas en Favoritos, la ruta queda vacía y no se puede guardar → hallazgo 1 |
| 5 | Nueva alerta diaria | «Guardar alerta» | ✅ | |

## 3. Evaluación heurística

| Heurística | Lo que cumple (evidencia) | Problemas |
|---|---|---|
| H1 · Visibilidad del estado | Tiempo real en Inicio y monitoreo, «Actualizado hace…», «Paso N de 3», toasts, «Enviando…», «Entendiendo tu reporte…» | 4, 7 |
| H2 · Relación con el mundo real | Lenguaje limeño («combi», «chanteando», «trancadera»), nombres reales de líneas y paraderos | — |
| H3 · Control y libertad | Cerrar el reporte en cualquier paso, «Editar» en el resumen, «¿Descartar cambios?» en alertas, la IA solo propone | — |
| H4 · Consistencia y estándares | Mismos componentes en toda la app (Header, Chip, Button), colores fijos: rojo = seguridad, amarillo = en vivo, azul = usuario | 5 |
| H5 · Prevención de errores | Confirmación con ELIMINAR, «¿Terminar el viaje?», validación de días, nunca «Llamar» sin confirmar | 1 |
| H6 · Reconocer antes que recordar | Línea sugerida al reportar, lugares Casa/Trabajo/U, sugerencias de destino | 6 |
| H7 · Flexibilidad y eficiencia | Dos caminos para reportar (paso a paso o con tus palabras), dictado por voz, accesos rápidos | 3 |
| H8 · Diseño estético y minimalista | Una tarea por pantalla, mapa como protagonista, panel de reporte con 6 opciones | — |
| H9 · Recuperarse de errores | Estados E1–E10 con «Reintentar» y WhatsApp, cola sin conexión, «¿Quisiste decir…?», «No entendí del todo» con camino sin IA | — |
| H10 · Ayuda y documentación | Onboarding, pistas de dictado y privacidad, Ayuda por WhatsApp en Ajustes | — |

## 4. Hallazgos

Para cada hallazgo se marca en el iPhone si se **confirma** o se **descarta**. Los descartados no se cuentan en la PPT.

| #   | Problema                                                                                                                                                                                                   | Pantalla                                            | Heurística | Sev. | Mejora                                                                                              | Verificado en iPhone      | Estado    |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ---------- | ---- | ------------------------------------------------------------------------------------------------------------- | ------------------------- | --------- |
| 1 | El asistente prepara la alerta, pero si el usuario no tiene favoritos la ruta queda vacía («Marca una línea o un paradero como favorito…») y no se puede guardar: callejón sin salida tras usar la IA | `alerta.tsx` (desde `asistente.tsx`) | H5 | 3 | Si no hay favoritos, ofrecer las rutas al destino sugerido, o avisar en el asistente antes de abrir la alerta | Aplicada: la alerta del asistente ofrece las líneas que llegan al destino sugerido, con su paradero más cercano, aunque no haya favoritos (`getOpcionesRutaAlerta`) | ☑ confirmado | aplicada (8.2b) |
| 2 | En «Con tus palabras» y en el asistente el teclado se abre solo y puede tapar el botón del pie («Armar reporte», «Preparar»); como el campo es multilínea, «Intro» hace un salto de línea en vez de enviar | `CampoIA.tsx`, `reporte/texto.tsx`, `asistente.tsx` | H7 | 3 | Ajustar la pantalla al teclado (KeyboardAvoidingView) o mostrar el botón sobre el teclado | Aplicada: la pantalla se ajusta al teclado (`KeyboardAvoidingView`) y el botón queda visible | ☑ confirmado | aplicada (8.2b) |
| 3 | El asistente solo se encuentra desde la Búsqueda; quien quiere «un aviso» busca en la campana, en Alertas o en Favoritos | `buscar.tsx` | H7 | 2 | Acceso «Con tus palabras» también desde Favoritos o Alertas, o en Inicio | Aplicada: botón «Crear alerta con tus palabras» en Favoritos (también en su estado vacío) | ☑ confirmado | aplicada (8.2b) |
| 4 | Al entrar al reporte desde la IA, el paso dice «Paso 2 de 3» y no indica que las opciones las marcó la IA | `reporte/estado.tsx`, `transito.tsx` | H1 | 1 | Línea «La IA marcó esto, revísalo» cuando el borrador viene de la IA | Aplicada: aviso «La IA llenó estas opciones. Revísalas antes de enviar.» en los pasos (`AvisoIA`) | ☑ confirmado | aplicada (8.2b) |
| 5 | En el panel de reporte, «Ubicación de combi» ya aparece seleccionado antes de tocar nada, y puede parecer que ya se eligió | `reporte/index.tsx` | H4 | 1 | Mostrarlo como opción normal o como «más usado» sin estado seleccionado | Aplicada: ningún Tile aparece marcado al abrir el panel | ☑ confirmado | aplicada (8.2b) |
| 6 | No se puede buscar un paradero por nombre: para la alerta de un paradero que no es el cercano hay que encontrarlo en el mapa | `buscar.tsx`, `(tabs)/index.tsx` | H6 | 2 | Incluir paraderos en los resultados de búsqueda | Aplicada: la búsqueda muestra una sección «Paraderos» que abre su detalle (`buscarParaderos`) | ☑ confirmado | aplicada (8.2b) |
| 7 | La campana de Inicio siempre muestra el punto rojo y dice «Alertas, hay novedades», aunque no haya avisos sin leer (la tab Alertas sí usa el contador real) | `(tabs)/index.tsx` | H1 | 2 | Usar `noLeidas` de `useNotificaciones()` para el punto y la etiqueta | Aplicada: el punto y la etiqueta siguen a los avisos sin leer (`noLeidas`) | ☑ confirmado | aplicada (8.2b) |

**Resumen:** 7 hallazgos, **los 7 confirmados por el autor en el iPhone** (28/11/2026): 0 de severidad 4, 2 de severidad 3, 3 de severidad 2 y 2 de severidad 1. **Los 7 se corrigieron en el paso 8.2b** (decisión 84).

## 5. Resultado de las pruebas de funcionamiento

Ver `docs/PRUEBAS.md`: **49 / 49** casos pasan (28/11/2026).

## 6. Trabajo futuro: prueba con usuarios

**No se realizó** por falta de participantes. Queda lista para aplicarse con **3 a 5 personas** (de 18 a 35 años, que usen combi al menos tres veces por semana, una a la vez, de 15 a 20 minutos).

- **Preparación:** app abierta en Inicio con la cuenta de prueba, ubicación de prueba encendida, sin alertas previas, cronómetro. Grabación solo con permiso.
- **Consentimiento:** «Esta prueba es para un trabajo de la universidad. No guardaré tu nombre; aparecerás como Usuario N. Puedes detenerte cuando quieras. ¿Me autorizas a grabar la pantalla y tu voz?»
- **Introducción:** «No estoy evaluándote a ti, sino a la app. Te leeré unas situaciones; resuélvelas como en tu celular y dime en voz alta lo que piensas. No podré ayudarte durante las tareas.»
- **Tareas (leer tal cual):**
  - **T1:** «Hoy quieres ir al Jockey Plaza desde donde estás. Averigua cómo llegar y sigue tu combi hasta que te bajes.» (5 min)
  - **T2:** «Estás en el paradero y acaba de pasar La 50. Avisa a otros pasajeros dónde está y cómo va.» (4 min)
  - **T3:** «Todos los días sales a las 7:00 desde el Paradero Puente Nuevo. Haz que la app te avise cuando tu combi esté cerca.» (4 min)
  - **T4:** «Acabas de ver que La 50 pasó llenísima. Avísalo a otros pasajeros, pero esta vez sin elegir opciones una por una.» (3 min)
  - **T5:** «Quieres que la app te prepare un aviso para ir a tu trabajo todos los días a las 7:30.» (3 min)
- **Reglas del moderador:** no señalar ni nombrar botones; si la persona se queda callada, solo «¿Qué estás pensando?»; si llega al tiempo máximo, «No completó».
  - **Seguridad:** ninguna tarea usa el reporte de seguridad. Si la persona entra a la alerta urgente, se toca **«Ahora no»**, nunca «Llamar».
- **Por tarea se registra:** resultado (Éxito / Con ayuda / No completó), tiempo, facilidad (1–5), errores y lo que dijo en voz alta.
- **SUS al final:** de 1 a 5 en cada afirmación.
  1. Me gustaría usar esta app con frecuencia.
  2. La encontré innecesariamente compleja.
  3. Fue fácil de usar.
  4. Necesitaría ayuda técnica para usarla.
  5. Las funciones estaban bien integradas.
  6. Había demasiada inconsistencia.
  7. La mayoría aprendería a usarla rápido.
  8. Fue muy complicada de usar.
  9. Me sentí seguro(a) usándola.
  10. Necesité aprender muchas cosas antes de usarla.

  **Cálculo:** en las impares se suma (respuesta − 1); en las pares, (5 − respuesta). La suma × 2,5 da el puntaje de 0 a 100, donde 68 es el promedio.
- **Qué se compararía:** si los usuarios tropiezan en los hallazgos 1–7 (en especial T5 y el teclado en T4).

## 7. Uso en la PPT (paso 8.3)

- Método: inspección (recorrido cognitivo + heurísticas de Nielsen) y su limitación (sin usuarios reales; la prueba con usuarios es trabajo futuro).
- Pasos por tarea: T1 8 · T2 5 · T3 4 · T4 5 · T5 5.
- Hallazgos confirmados por severidad (7: dos de sev. 3, tres de sev. 2, dos de sev. 1), y los 2 o 3 principales con su mejora aplicada.
- Resultado de `docs/PRUEBAS.md`: 49 / 49.
