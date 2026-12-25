# Preguntas de la trivia familiar

La app descarga `preguntas.json` al abrirse. Si no hay internet, usa la última copia que tenga.

- `version`: fecha de la tanda (AAAA-MM-DD). La app usa siempre la más reciente.
- `preguntas`: `c` categoría, `l` nivel (0 fácil a 3 experto), `q` pregunta, `n` curiosidad, `fuente` de donde sale el dato.
  - De cuatro respuestas: `a`, con la correcta en primer lugar.
  - De verdadero o falso: `v` (`true` o `false`). Si es falsa, `n` explica por qué.
  - `hasta` (opcional): último día en que se puede usar la pregunta.
- `retirar`: textos exactos de preguntas incluidas en la app que ya no deben salir.

Categorías: `geo`, `his`, `cie`, `nat`, `cin`, `mus`, `art`, `dep`, `com`, y `act` para lo que no encaje en ninguna. La app mezcla cada pregunta con las de siempre de su categoría.

Antes de publicar un cambio: `node validar.js`.
