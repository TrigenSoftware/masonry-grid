import path from 'path'
import fs from 'fs/promises'

const { dirname } = import.meta
const sourcePattern = path.join(dirname, '../sandboxes/*/*/dist')
const targetRoot = path.join(dirname, 'public/sandboxes')

async function moveAllSandboxes() {
  await fs.rm(targetRoot, {
    recursive: true,
    force: true
  })

  for await (const distPath of fs.glob(sourcePattern)) {
    const sandboxPath = path.relative(
      path.join(dirname, '../sandboxes'),
      distPath.replace(/\/dist$/, '')
    )
    const targetPath = path.join(targetRoot, sandboxPath)

    await fs.mkdir(targetPath, {
      recursive: true
    })
    await fs.cp(distPath, targetPath, {
      recursive: true,
      force: true
    })

    console.info(`Copied ${distPath} -> ${targetPath}`)
  }
}

try {
  await moveAllSandboxes()
} catch (err) {
  console.error('Error moving sandboxes:', err)
  process.exit(1)
}
