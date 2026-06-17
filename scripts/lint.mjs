import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const root = resolve(new URL('..', import.meta.url).pathname)
const banned = [
  'github.com/rishavanand',
  'linkedin.com/in/rishavanand"',
  'Top 0.2%',
  'AVAILABLE_FOR_DEPLOYMENT',
  'race_conditions',
  'UPTIME_TARGET',
  'self-healing circuit breaker',
  'final-portfolio.html',
]

const requiredFiles = [
  'public/resume/Rishav_Anand_Resume.pdf',
  'public/favicon.svg',
  'public/og-cover.png',
  'src/data/portfolio.js',
  'README.md',
]

function walk(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry)
    if (entry === 'node_modules' || entry === 'dist' || entry === '.git') return []
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

const failures = []
for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) failures.push(`Missing required file: ${file}`)
}

for (const file of walk(root)) {
  if (relative(root, file) === 'scripts/lint.mjs') continue
  if (!/\.(?:js|jsx|html|css|md|json|txt|yml)$/.test(file)) continue
  const content = readFileSync(file, 'utf8')
  for (const value of banned) {
    if (content.includes(value)) failures.push(`${relative(root, file)} contains banned text: ${value}`)
  }
}

if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}

console.log('Portfolio source checks passed.')
