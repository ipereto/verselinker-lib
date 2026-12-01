# verselinker-lib

Librería en TypeScript que encuentra citas bíblicas en español dentro de un texto ("Juan 3:16", "1 Co 13:4-7", "Sal 23") y arma su enlace a la Reina-Valera de la Sociedad Bíblica Trinitaria (RV-SBT). Solo genera enlaces: no incluye ni muestra texto bíblico.

## Instalación

Se instala desde GitHub fijada a un tag (no se publica en npm):

```bash
npm install github:ipereto/verselinker-lib#v0.1.0
```

```ts
import { findCitations, linkify, parseReference, toUrl } from 'verselinker-lib';

findCitations('Lee Juan 3:16 hoy');
// [{ reference: { book: 'JHN', chapter: 3, verseStart: 16 }, start: 4, end: 13,
//    text: 'Juan 3:16', url: 'https://www.tbsonlinebible.com/#es_JHN_3_16' }]

linkify('Lee Jn 3:16; Sal 23.');
// [{ type: 'text', text: 'Lee ' },
//  { type: 'link', text: 'Jn 3:16', url: 'https://www.tbsonlinebible.com/#es_JHN_3_16' },
//  { type: 'text', text: '; ' },
//  { type: 'link', text: 'Sal 23', url: 'https://www.tbsonlinebible.com/#es_PSA_23' },
//  { type: 'text', text: '.' }]

toUrl(parseReference('1 Co 13:4-7')!); // 'https://www.tbsonlinebible.com/#es_1CO_13_4,5,6,7'
```

## Desde una página HTML (jsDelivr)

```html
<p id="texto">Lee Juan 3:16 y Sal 23.</p>
<script type="module">
  import { linkify } from 'https://cdn.jsdelivr.net/gh/ipereto/verselinker-lib@v0.1.0/dist/index.js';

  const p = document.getElementById('texto');
  p.replaceChildren(
    ...linkify(p.textContent).map((s) => {
      if (s.type === 'text') return document.createTextNode(s.text);
      const a = document.createElement('a');
      a.href = s.url;
      a.textContent = s.text;
      return a;
    }),
  );
</script>
```

## Qué reconoce

- Versículo, rango y capítulo: `Juan 3:16`, `1 Co 13:4-7`, `Jn 3.16`, `Jn 3:16–18`, `Sal 23`.
- Nombres completos y abreviaturas, con o sin acento o punto, y con numeral arábigo o romano: `1Co`, `I Corintios`, `Éx.`, `Sal.`.
- El nombre del libro debe empezar en mayúscula dentro de un texto (así "mi 2 hijos" no enlaza a Miqueas). `parseReference` y `bookByName` no distinguen mayúsculas.

Cómo se enlaza:

- Capítulo entero: `Sal 23` → `#es_PSA_23`.
- Rango que cruza capítulos: `Gn 1:1-2:3` → solo el primer versículo, `#es_GEN_1_1`.
- Libro de un solo capítulo: `Jud 3` → `#es_JUD_1_3`.
- En una lista con comas (`Jn 3:16,18`) solo se enlaza el primer rango.
- Sin capítulo (`Job`), con capítulo o versículo imposible (`Jn 0:5`, `Sal 151`) o con rango invertido (`Jn 3:18-16`) no se enlaza.
