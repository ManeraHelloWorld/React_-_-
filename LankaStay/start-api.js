import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const windows = process.platform === 'win32'
const python = windows ? '.venv/Scripts/python.exe' : '.venv/bin/python'
const options = { stdio: 'inherit' }

if (process.argv.includes('--install')) {
  if (!existsSync(python)) {
    execFileSync(windows ? 'python' : 'python3', ['-m', 'venv', '.venv'], options)
  }
  execFileSync(python, ['-m', 'pip', 'install', '-r', 'task_manager/requirements.txt'], options)
} else {
  execFileSync(python, ['-m', 'uvicorn', 'main:app', '--app-dir', 'task_manager', '--port', '8008'], options)
}
