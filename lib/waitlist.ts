import { createWriteStream, existsSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'

export interface WaitlistEntry {
  email: string
  purpose?: string
  createdAt: string
}

export interface WaitlistStore {
  add(input: {
    email: string
    purpose?: string
    createdAt?: string
  }): Promise<{ added: boolean; duplicate: boolean }>
  listEmails(): Promise<string[]>
}

/*
  Storage is behind a small interface so the database can be swapped later.
  A file does not work on serverless hosts such as Vercel — see README.md for
  the documented options.
*/
export class FileWaitlistStore implements WaitlistStore {
  private readonly file: string
  private lock: Promise<{ added: boolean; duplicate: boolean }> =
    Promise.resolve({ added: false, duplicate: false })

  constructor(file: string) {
    this.file = file
  }

  private async read(): Promise<WaitlistEntry[]> {
    try {
      const raw = readFileSync(this.file, 'utf8')
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed.entries) ? parsed.entries : []
    } catch {
      return []
    }
  }

  private async write(entries: WaitlistEntry[]): Promise<void> {
    await new Promise<void>((resolve, reject) => {
      const dir = join(this.file, '..')
      if (!existsSync(dir)) {
        // eslint-disable-next-line no-sync
        require('fs').mkdirSync(dir, { recursive: true })
      }
      const stream = createWriteStream(this.file)
      stream.write(JSON.stringify({ entries }, null, 2))
      stream.end((err?: Error | null) => (err ? reject(err) : resolve()))
    })
  }

  async add(input: { email: string; purpose?: string; createdAt?: string }) {
    const email = input.email.trim().toLowerCase()
    const entry: WaitlistEntry = {
      email,
      purpose: input.purpose?.trim().slice(0, 500) || undefined,
      createdAt: input.createdAt || new Date().toISOString(),
    }

    this.lock = this.lock.then(async () => {
      const entries = await this.read()
      const exists = entries.some((e) => e.email.toLowerCase() === email)
      if (exists) {
        return { added: false, duplicate: true }
      }
      await this.write([...entries, entry])
      return { added: true, duplicate: false }
    })

    return this.lock
  }

  async listEmails(): Promise<string[]> {
    const entries = await this.read()
    return entries.map((e) => e.email).sort()
  }
}

/* In-memory store used by tests so they never touch the data folder. */
export class MemoryWaitlistStore implements WaitlistStore {
  private entries = new Map<string, WaitlistEntry>()

  async add(input: { email: string; purpose?: string; createdAt?: string }) {
    const email = input.email.trim().toLowerCase()
    if (this.entries.has(email)) {
      return { added: false, duplicate: true }
    }
    this.entries.set(email, {
      email,
      purpose: input.purpose?.trim().slice(0, 500) || undefined,
      createdAt: input.createdAt || new Date().toISOString(),
    })
    return { added: true, duplicate: false }
  }

  async listEmails(): Promise<string[]> {
    return [...this.entries.keys()].sort()
  }
}

/*
  Mutable binding: production uses the file store; tests swap in the in-memory
  store so the data folder is never touched.
*/
export let waitlistStore: WaitlistStore = new FileWaitlistStore(
  join(process.cwd(), 'data', 'waitlist.json')
)

export function setWaitlistStore(store: WaitlistStore) {
  waitlistStore = store
}
