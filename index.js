let map = ""

for(const heading of document.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
  const text = getText(heading)
  if (screenaderVisible(heading) && (heading.offsetHeight > 0 || heading.offsetWidth) && text) { // visible
    const n = parseInt(heading.tagName.match(/\d/)[0])
    map += (new Array((n-1)*2)).fill("-").join("") + heading.tagName.toLowerCase() + ": " + text + "\n"
  }
}
console.log(map)

function getText(heading) {
  const labelledby = heading.getAttribute('aria-labelledby')
  return heading.getAttribute('aria-label') || (labelledby && document.getElementById(labelledby)) || heading.innerText.replace(/\n/g, '')
}

function screenaderVisible(element) {
  return !element.closest('[aria-hidden=""], [aria-hidden="true"]')
}
