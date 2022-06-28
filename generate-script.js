import fs from 'fs'
import { minify } from 'terser'

const source = fs.readFileSync('index.js', 'utf-8')

console.log('Minifying code')
const result = await minify(source, {toplevel: true})
const code = encodeURI(`javascript: void function(){${result.code}}()`)

console.log('Updating readme.md')
const readme = fs.readFileSync('README.md', 'utf-8')
const newReadme = readme.replace(/```js\n.+\n```/, `\`\`\`js\n${code}\n\`\`\``)
fs.writeFileSync('README.md', newReadme)

console.log('Updating index.html')
const page = fs.readFileSync('index.html', 'utf-8')
const newPage = page.replace(/<!---->.+/, `<!----><a href="${code}">Headings</a>`)
fs.writeFileSync('index.html', newPage)
