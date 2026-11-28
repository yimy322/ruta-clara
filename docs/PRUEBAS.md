# Pruebas de funcionamiento · RutaClara

Lista de **pruebas de funcionamiento** del MVP para el Proyecto Final. Se recorre en el iPhone y se marca cada caso que pasa. **No se marca un caso sin haberlo probado.** Si un caso falla, queda sin marcar y se anota en «Fallas encontradas».

| Dato | Valor |
|---|---|
| Dispositivo y versión de iOS | |
| App | Expo Go (SDK 58) · `npx expo start` |
| Fecha | 28/11/2026 |
| Commit probado | `e8bea4e` (README de entrega) |

**Preparación:** sesión iniciada, «Usar ubicación de prueba» encendido (Perfil → Desarrollo → Ver datos), red activa, permisos de ubicación y notificaciones concedidos, cuota de IA del día disponible.

> **Seguridad:** en los reportes de seguridad **nunca tocar «Llamar»** (el 105 es la central real de la PNP). Usar siempre «Ahora no».

## A · Acceso y cuenta nueva
- [x] **A1 · Onboarding** (primer uso o Perfil → Desarrollo → Reiniciar onboarding): se ven las 2 pantallas y se puede avanzar u omitir
- [x] **A2 · Ingreso con código:** llega el correo con el código; al escribir los 6 dígitos entra solo
- [x] **A3 · Nombre la primera vez** (cuenta nueva): pasa a Inicio y el nombre aparece en Mi perfil
- [x] **A4 · Sesión guardada:** al cerrar la app del todo y abrirla, entra directo a Inicio
- [x] **A5 · Cerrar sesión** (Mi perfil → Cerrar sesión): vuelve al ingreso y al entrar pide el código

## I · Inicio (F1_04)
- [x] **I1 · Mapa con datos:** punto azul, paraderos «P» y burbujas amarillas de unidades
- [x] **I2 · Paradero cercano:** la tarjeta «Cerca de ti» muestra paradero, distancia y próximas unidades; abre el detalle (F3_02)
- [x] **I3 · Centrar en mí:** tras mover el mapa, el botón de ubicación lo devuelve al usuario
- [x] **I4 · Permiso de ubicación** (quitarlo en Ajustes del iPhone): aparece el aviso; al activarlo, Inicio se recarga
- [x] **I5 · Tiempo real** (reporte desde otra cuenta o `/dev/datos` → Refrescar): Inicio se actualiza solo

## V · Búsqueda y viaje (F1_05–F1_10)
- [x] **V1 · Buscar destino** («Jockey»): sugerencias con la parte que coincide en negrita
- [x] **V2 · Error de escritura** («Jokey Plasa»): «¿Quisiste decir Jockey Plaza?»
- [x] **V3 · Resultados y filtros:** ordenados por tiempo, recomendada resaltada, mini-mapa con destino rojo; los filtros funcionan
- [x] **V4 · Detalle de ruta** (La 50): recorrido, afluencia y botón para tomar la ruta
- [x] **V5 · Monitoreo en vivo:** la unidad se acerca, el tiempo baja y sale «¡Tu carro está llegando!»
- [x] **V6 · Notificación en segundo plano** (salir de la app en V5): llega «¡Tu carro está llegando!»
- [x] **V7 · A bordo** («Ya subí» → «Avísame para bajar»): avanza por los paraderos; aviso y vibración un paradero antes
- [x] **V8 · Fin del viaje:** «¡Llegaste!» con valoración; al cerrar vuelve a Inicio

## R · Reportes (F2_01–F2_08)
- [x] **R1 · Ubicación y estado** (La 50 → Lleno → arrastrar el pin → enviar): Gracias con puntos; fila en `reportes` con las coordenadas del pin
- [x] **R2 · Desvío** (La 50 → «Confirma dónde se desvió» → enviar): Gracias; fila `desvio`
- [x] **R3 · Paradero lleno:** Gracias; el paradero muestra el reporte
- [x] **R4 · Tránsito con foto:** Gracias; la foto queda en Storage (`fotos-reportes`)
- [x] **R5 · Seguridad** («Robo» → enviar; mantener ALERTA URGENTE → **«Ahora no»**): Gracias; aparece en el mapa de seguridad
- [x] **R6 · Sin conexión** (modo avión → reportar → quitar modo avión): pantalla «sin conexión» con el reporte en cola; se envía solo al volver la red

## IA · Inteligencia artificial (Fase 7)
- [x] **IA1 · Reporte con tus palabras** («La 50 viene llena y chanteando»): abre Estado con «Lleno» y «Chanteando» marcados
- [x] **IA2 · Tránsito con IA** («Trancadera en Javier Prado por un choque»): abre Tránsito con «Trancadera» y «Choque»
- [x] **IA3 · Dictado por voz** (micrófono del teclado): se interpreta igual que lo escrito
- [x] **IA4 · No entendió** («hola»): «No entendí del todo…» y el botón «Reportar paso a paso»
- [x] **IA5 · Asistente → rutas** (Buscar → Con tus palabras → «Quiero ir al Jockey Plaza»): abre Resultados «Mi ubicación → Jockey Plaza»
- [x] **IA6 · Asistente → alerta** («Avísame para ir al Jockey a las 7:30 de lunes a viernes, 10 minutos antes»): abre «Nueva alerta diaria» con 7:30, L–V y 10 min; no se guarda sin tocar «Guardar alerta»
- [x] **IA7 · Límite diario:** en Supabase, `uso_ia` sube con cada uso (máximo 30)

## F · Favoritos, alertas y notificaciones (F3)
- [x] **F1 · Favoritos** (★ en un paradero y en una línea): aparecen en Favoritos y siguen al reabrir la app
- [x] **F2 · Crear alerta** (paradero → «Suscribirme a alertas del paradero» → Guardar alerta): toast «Alerta guardada»; aparece en Favoritos
- [x] **F3 · Editar y eliminar alerta:** se actualiza la hora; al eliminarla desaparece
- [x] **F4 · Recordatorio local** (alerta para hoy a ahora + minutos antes + 2 min, salir de la app): llega el recordatorio
- [x] **F5 · Centro de notificaciones** (Perfil → Desarrollo → Simular aviso de alerta): el aviso aparece en Alertas; el punto rojo de la tab se va al leerlo
- [x] **F6 · Mapa de seguridad** (chip Seguridad): zonas roja y ámbar; el filtro cambia entre 2 h, 6 h y 24 h

## C · Cuenta (D1–D5)
- [x] **C1 · Editar nombre** (Ajustes → Mi cuenta → Nombre): «Nombre actualizado»; se ve en Mi cuenta y Mi perfil
- [x] **C2 · Desactivar cuenta** («Desactivar o eliminar mi cuenta» → Desactivar): cierra sesión; al volver a entrar se reactiva
- [x] **C3 · Programar y cancelar eliminación** (escribir ELIMINAR → Entendido → entrar → Cancelar eliminación): muestra la fecha; al cancelar queda normal

## AC · Accesibilidad (A1/A2)
- [x] **AC1 · Tema oscuro:** toda la app y el mapa en oscuro, legibles
- [x] **AC2 · Alto contraste:** colores de alto contraste en toda la app
- [x] **AC3 · Texto al 200 %:** el texto crece sin cortarse
- [x] **AC4 · Reducir movimiento:** el mapa y las pantallas cambian sin animaciones
- [x] **AC5 · Señales sin color:** íconos junto a los colores (zonas, estados)
- [x] **AC6 · VoiceOver en Inicio:** cada control tiene un nombre claro

## E · Errores y estados (E1–E10)
- [x] **E1 · Sin red** (modo avión → Inicio y Rutas): estados de error con reintentar; la app no se cierra
- [x] **E2 · Error del servicio** (`/dev/datos` → forzar error → buscar rutas): «Reintentar» y «Escríbenos por WhatsApp»
- [x] **E3 · Lista vacía** (`/dev/datos` → forzar vacío → Favoritos y Alertas): estados vacíos con una acción para empezar

## Resultado

**Casos que pasan: 49 / 49**

### Fallas encontradas

Ninguna. Las mejoras de usabilidad del paso 8.2b vienen de `docs/USABILIDAD.md` §4, no de fallas funcionales.
