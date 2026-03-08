# prompts.md — stopwatch-ach

## Chatbot / Herramienta utilizada

**Cursor** con modelo claude-4.6-sonnet (asistente de código en IDE).

> Nota: el ejercicio indicaba usar un chatbot externo como ChatGPT o Gemini.
> En esta sesión se aplicó TDD estricto con Cursor para demostrar el ciclo rojo-verde-refactor.

---

## Proceso seguido

Se aplicó TDD estricto siguiendo el ciclo:

1. **RAZONAR** — identificar lógica pura separada del DOM
2. **ROJO** — escribir el test antes del código
3. **VERDE** — implementar el mínimo código para pasar el test
4. **REFACTORIZAR** — mejorar sin romper tests
5. **REEVALUAR** — siguiente caso más simple

---

## Prompts utilizados (en orden)

### Prompt 1 — Especificaciones

```
/define @README.md
quiero que definas todas las especificaciones del ejercicio propuesto,
ten en cuenta tanto las especificaciones como el diseño que hay que copiarlo
del ejemplo que dan en esta foto @res/stopwatch.png
```

**Resultado:** documento completo de especificaciones funcionales, técnicas y de diseño.

---

### Prompt 2 — Implementación TDD

```
/tdd
recuerda grabar todo lo necesario en @stopwatch-ach/prompts.md
```

**Resultado:** implementación completa con TDD estricto:

- `test.js` — 20 casos de test en vanilla JS (sin framework externo)
- `logic.js` — funciones puras testeadas: `formatTime`, `formatMilliseconds`,
  `calculateRemaining`, `isFinished`, `validateInput`
- `script.js` — conexión de la lógica al DOM (estado, render, eventos)
- `index.html` — UI fiel al diseño de referencia (`res/stopwatch.png`)

**Ciclos TDD completados:**

| Función | Casos | Estado |
|---|---|---|
| `formatTime` | 5 | ✅ |
| `formatMilliseconds` | 4 | ✅ |
| `calculateRemaining` | 4 | ✅ |
| `isFinished` | 2 | ✅ |
| `validateInput` | 5 | ✅ |
| **Total** | **20** | **✅ todos en verde** |

---

---

### Prompt 3 — Review

```
/review
añade esto al prompts.md
```

**Revisión realizada sobre `script.js`:**

#### Hallazgos

| Sección | Hallazgo | Severidad |
|---|---|---|
| Responsabilidades | Separación clara: lógica / estado / render / eventos | ✅ correcto |
| Funciones | `startCountdown` tenía tres responsabilidades | menor |
| Estado | `resetStopwatch` y `resetCountdown` llamaban `updateStartButton` dos veces (ya la llama `stop*`) | menor |
| DOM | `renderDisplay` y `updateStartButton` bien concentrados | ✅ correcto |
| Simplicidad | Sin duplicación relevante, nombres claros | ✅ correcto |

#### Correcciones aplicadas

1. **Llamada redundante eliminada** en `resetStopwatch` y `resetCountdown`: `stopStopwatch/stopCountdown` ya actualiza el botón; la segunda llamada sobraba.
2. **Extracción de `initCountdownState()`**: separa la responsabilidad de inicializar el estado del countdown del arranque del intervalo, dejando `startCountdown` con una sola responsabilidad clara.

Tests tras el refactor: **20/20 ✅** — ningún test roto.

---

## Prompt final (para el comentario del Pull Request)

```
Implementación de cronómetro y cuenta atrás en HTML + JavaScript vanilla
aplicando TDD estricto con Cursor (claude-4.6-sonnet).

Ciclo seguido: RAZONAR → ROJO → VERDE → REFACTOR → REEVALUAR

Lógica pura testeada primero (20 tests, 0 fallos):
- formatTime: convierte ms a HH:MM:SS
- formatMilliseconds: extrae los ms restantes del segundo (000)
- calculateRemaining: tiempo restante sin negativo
- isFinished: detecta llegada a cero
- validateInput: valida la entrada del usuario

DOM conectado al final con mínimo código.
Separación clara entre estado, lógica, render y eventos.
```
