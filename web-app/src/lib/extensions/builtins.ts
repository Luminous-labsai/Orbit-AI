import type { ExtensionModule, ValidatedManifest } from '@orbit-ai/extension-api'
import * as assistant from '../../../../extensions/assistant-extension/package.json'
import * as vectorDb from '../../../../extensions/vector-db-extension/package.json'
import * as rag from '../../../../extensions/rag-extension/package.json'

/**
 * A built-in that runs in the host process through `activate(ctx)`. The
 * manifest comes from the package's `jan` field and is validated at build
 * time by the builtins test.
 *
 * Its calls take the same dispatcher path as a worker's, so the same
 * argument checks apply: contribution ids follow the manifest grammar
 * (`isContributionId`), messages and status texts have the same length
 * caps. The worker limits do not apply (`BUILTIN_LIMITS`): no notification
 * rate, no cap on listeners per event or requests at once, no log budget.
 */
export interface BuiltinExtension {
  manifest: ValidatedManifest
  /** Lazy, so extension code stays out of the boot bundle graph. */
  load(): Promise<ExtensionModule>
  /** Ids of built-ins that must be active first. */
  dependsOn?: string[]
  /** Runs on mobile (no native plugin dependencies). Desktop-only otherwise. */
  mobile?: boolean
}

// Read field by field off the namespace import (never the whole object) so
// the bundler keeps only these exports of each package.json.
const manifestOf = (pkg: {
  name: string
  version: string
  jan: Omit<ValidatedManifest, 'name' | 'version'>
}): ValidatedManifest => ({ ...pkg.jan, name: pkg.name, version: pkg.version })

/**
 * The built-ins the host activates, in no particular order (dependsOn
 * decides).
 */
export const HOST_BUILTINS: BuiltinExtension[] = [
  {
    manifest: manifestOf({
      name: assistant.name,
      version: assistant.version,
      jan: assistant.jan,
    }),
    load: () => import('@orbit-ai/assistant-extension'),
  },
  {
    manifest: manifestOf({
      name: vectorDb.name,
      version: vectorDb.version,
      jan: vectorDb.jan,
    }),
    load: () => import('@orbit-ai/vector-db-extension'),
  },
  {
    manifest: manifestOf({
      name: rag.name,
      version: rag.version,
      // JSON imports widen the control `type` literals to string; the
      // builtins test checks this against validateManifest.
      jan: rag.jan as Omit<ValidatedManifest, 'name' | 'version'>,
    }),
    load: () => import('@orbit-ai/rag-extension'),
    dependsOn: ['jan.vector-db'],
  },
]

export function getHostBuiltins(
  opts: { mobile?: boolean } = {}
): BuiltinExtension[] {
  return HOST_BUILTINS.filter((b) => (opts.mobile ? b.mobile : true))
}
