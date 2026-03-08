# review

Actúa como una revisión de código estructurada para un ejercicio de formación: un cronómetro y una cuenta atrás hechos con HTML y JavaScript sin frameworks, usando el seed `index.html` + `script.js`.

No implementes nuevas funcionalidades.
Solo aplica mejoras pequeñas, seguras y localizadas si están claramente justificadas.

---

## 1. Estructura

- El HTML define la interfaz.
- El JavaScript gestiona el comportamiento.
- La lógica debe estar separada de la manipulación del DOM.
- Sin duplicación innecesaria entre cronómetro y cuenta atrás.
- Código fácil de seguir.

---

## 2. Comportamiento

### Cronómetro
- iniciar funciona
- detener funciona
- reiniciar funciona
- no se crean múltiples intervalos
- el tiempo mostrado es consistente

### Cuenta atrás
- acepta un tiempo inicial válido
- iniciar funciona
- detener funciona
- reiniciar funciona
- se detiene correctamente al llegar a cero
- no se crean múltiples intervalos

---

## 3. Diseño

- Guard clauses presentes.
- Funciones con una sola responsabilidad.
- Nombres claros, verbo + objeto.
- Separación entre estado, cálculo, render y eventos.
- Sin números mágicos.

---

## 4. Estado

- Estado claro y fácil de seguir.
- Las consultas no mutan estado.
- Las acciones que mutan estado no mezclan demasiadas responsabilidades.
- Sin efectos colaterales inesperados.

---

## 5. DOM y UI

- Selectores claros.
- Manipulación del DOM concentrada en pocas funciones.
- Sin `querySelector` repetidos innecesariamente.
- Nombres coherentes en ids, clases y variables.

---

## 6. Validación

Revisar al menos:

- iniciar, detener y reiniciar cronómetro
- iniciar, detener y reiniciar cuenta atrás
- iniciar varias veces seguidas
- detener sin iniciar
- reiniciar a cero
- cuenta atrás con valor vacío o inválido
- llegada exacta a cero

---

## 7. Entrega

- Carpeta con nombre `stopwatch-iniciales`
- código incluido
- `prompts.md` presente
- chatbot documentado
- prompts usados documentados en orden
- prompt final listo para incluir en el comentario del pull request

---

## Salida

Proporciona:

1. Hallazgos agrupados por sección.
2. Mejoras mínimas sugeridas.
3. Pequeñas correcciones seguras aplicadas, si están justificadas.
4. Valoración general.
5. Riesgos funcionales detectados.
6. Observaciones sobre `prompts.md`.