export function manifest({ title, id, players, root }) {
  const name = title.trim()
  const identifier = id.trim()
  if (!name || name.length > 80 || /[\u0000-\u001f\ufffe\uffff]/u.test(name)) {
    throw Error('Enter a title of up to 80 characters.')
  }
  const parts = identifier.split('.')
  if (identifier.length > 120 || parts.some(part => part.length > 63 || !/^[a-z][a-z0-9-]*$/.test(part) || part.endsWith('-'))) {
    throw Error('Use a stable lowercase ID such as studio.orbit-tap. Start each part with a letter and keep hyphens inside it.')
  }
  if (!['1','2','3','4'].includes(players)) throw Error('Select one to four players.')
  if (!['.','site','dist'].includes(root)) throw Error('Choose a game folder.')
  const safeTitle = name.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  return `<?xml version="1.0" encoding="UTF-8"?>
<cartridge schema="1" id="${identifier}">
  <title>${safeTitle}</title>
  <players min="1" max="${players}"/>
  <runtime type="web" root="${root}" entry="index.html"/>
</cartridge>`
}

export function mountBuilder(element) {
  const error = element.querySelector('.validation')
  const code = element.querySelector('code')
  const save = element.querySelector('[data-save]')
  function update() {
    const data = Object.fromEntries([...element.querySelectorAll('[name]')].map(item => [item.name,item.value]))
    try {
      code.textContent = manifest(data)
      error.textContent = ''
    } catch (problem) {
      error.textContent = problem.message
      code.textContent = ''
    }
    for (const button of element.querySelectorAll('button')) button.disabled = !code.textContent
  }
  element.addEventListener('input', update)
  save.addEventListener('click', () => {
    const file = new Blob([code.textContent + '\n'], {type:'application/xml'})
    const link = document.createElement('a')
    link.href = URL.createObjectURL(file)
    link.download = 'cartridge.xml'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  })
  update()
}
