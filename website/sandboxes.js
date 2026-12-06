import path from 'path'
import fs from 'fs/promises'

const { dirname } = import.meta
const sourcePattern = path.join(dirname, '../sandboxes/*/*/dist')
const targetRoot = path.join(dirname, 'public/sandboxes')
// The example pages embed the sandboxes: Google indexes a sandbox as part of its page, not on its own
const robotsMeta = '<meta name="robots" content="noindex, indexifembedded" />'

async function addRobotsMeta(htmlPath) {
  const html = await fs.readFile(htmlPath, 'utf8')

  if (!html.includes('<head>')) {
    throw new Error(`No <head> in ${htmlPath}`)
  }

  await fs.writeFile(htmlPath, html.replace('<head>', `<head>\n    ${robotsMeta}`))
}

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
    await addRobotsMeta(path.join(targetPath, 'index.html'))

    console.info(`Copied ${distPath} -> ${targetPath}`)
  }
}

try {
  await moveAllSandboxes()
} catch (err) {
  console.error('Error moving sandboxes:', err)
  process.exit(1)
}
