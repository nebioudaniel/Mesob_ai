const fs = require('fs')
const path = require('path')

const file = path.join(process.cwd(), 'data', 'waitlist.json')

process.stdout.write('email,purpose,createdAt\n')

let entries = []
try {
  const parsed = JSON.parse(fs.readFileSync(file, 'utf8'))
  entries = Array.isArray(parsed.entries) ? parsed.entries : []
} catch {
  // No waitlist data yet — header only.
}

for (const entry of entries) {
  const purpose = String(entry.purpose ?? '').replace(/"/g, '""')
  process.stdout.write(`${entry.email},"${purpose}",${entry.createdAt}\n`)
}
