/**
 * Só para `node --test`: o app importa módulos sem extensão (resolução do
 * bundler), que o Node não resolve sozinho. Importar este arquivo ANTES de um
 * `await import()` de qualquer módulo de dados.
 */
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context);
    } catch (error) {
      if (!specifier.startsWith(".")) throw error;
      return nextResolve(`${specifier}.ts`, context);
    }
  },
});
