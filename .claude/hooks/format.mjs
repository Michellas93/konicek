// PostToolUse hook: po úpravě souboru (Edit/Write) ho naformátuje Prettierem.
// Jen Node, žádné jq ani shellové skripty, takže běží na macOS, Linuxu i Windows.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd()

try {
  const input = JSON.parse(readFileSync(0, 'utf8'))
  const filePath = input?.tool_input?.file_path
  if (!filePath) process.exit(0)

  const absolute = path.resolve(projectDir, filePath)
  const relative = path.relative(projectDir, absolute)
  const outsideProject =
    relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)
  if (outsideProject || !existsSync(absolute)) process.exit(0)

  // Prettier spouštíme přes Node, ne přes node_modules/.bin (na Windows je to .cmd skript).
  const prettierCli = path.join(projectDir, 'node_modules', 'prettier', 'bin', 'prettier.cjs')
  if (!existsSync(prettierCli)) process.exit(0)

  execFileSync(
    process.execPath,
    [prettierCli, '--write', '--ignore-unknown', '--log-level', 'warn', absolute],
    { cwd: projectDir, stdio: ['ignore', 'ignore', 'inherit'] },
  )
} catch {
  // Formátování nesmí nikdy zablokovat práci (např. soubor se syntaktickou chybou).
}
process.exit(0)
