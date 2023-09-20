let map = ""

for(const heading of document.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"][aria-level]')) {
  const text = getAccesibleName(heading)
  if (screenaderVisible(heading) && (heading.offsetHeight > 0 || heading.offsetWidth) && text) { // visible
    const n = heading.hasAttribute('aria-level') ? Number(heading.getAttribute('aria-level')) : Number(heading.tagName.match(/\d/)[0])
    map += (new Array((n-1)*2)).fill("-").join("") + heading.tagName.toLowerCase() + ": " + text + "\n"
  }
}
console.log(map)

function getAccesibleName(element) {
  const labelledby = element.getAttribute('aria-labelledby')
  const name = element.getAttribute('alt') || element.getAttribute('aria-label') || (labelledby && getText(document.getElementById(labelledby))) || getText(element)
  return name.trim()
}

function getText(heading) {
  let text = ''
  for(const node of heading.childNodes) {
    text += node instanceof HTMLElement ? getAccesibleName(node) : (node.textContent || '')
  }

  return text
}

function screenaderVisible(element) {
  return !element.closest('[aria-hidden=""], [aria-hidden="true"]')
}
