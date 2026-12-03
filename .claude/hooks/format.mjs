// PostToolUse hook: po úpravě souboru ho naformátuje Prettierem.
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
  if (relative.startsWith('..') || path.isAbsolute(relative) || !existsSync(absolute))
    process.exit(0)

  const prettier = path.join(projectDir, 'node_modules', '.bin', 'prettier')
  if (!existsSync(prettier)) process.exit(0)

  execFileSync(prettier, ['--write', '--ignore-unknown', '--log-level', 'warn', absolute], {
    cwd: projectDir,
    stdio: ['ignore', 'ignore', 'inherit'],
  })
} catch {
  // Formátování nesmí nikdy zablokovat práci.
}
process.exit(0)
