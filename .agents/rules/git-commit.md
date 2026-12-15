---
trigger: always_on
---

# Reglas de Git y Autocommit

Siempre que realices un commit, autocommit o sugieras un mensaje de commit, cumple estrictamente estas reglas:

1. **Formato Conventional Commits:**
   - Usa la estructura `<tipo>(<alcance opcional>): <descripción breve en imperativo>`.
   - Tipos permitidos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.
   - Mantén la primera línea en máximo 72 caracteres y redacta en español.

2. **Firma obligatoria como Co-Autor (Gemini):**
   - Todo commit debe incluir al final, separado por una línea en blanco, el trailer oficial del bot de Gemini en GitHub:

   Co-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>

3. **Ejemplo de salida esperada:**

    feat(api): configurar servidor inicial con express y mongoose

    Co-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>

4. **Seguridad antes de hacer autocommit:**
   - Verifica `git status` antes de confirmar cambios y nunca incluyas `node_modules/`, archivos `.env` ni credenciales.
