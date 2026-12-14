// Verificación estática. No escribe archivos ni solicita recursos por red.
import { readFileSync, readdirSync, statSync, realpathSync } from 'node:fs'
import { relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = realpathSync(fileURLToPath(new URL('../../', import.meta.url)))
let errors = 0
let warnings = 0
const fail = message => { errors++; console.error('ERROR  ' + message) }
const warn = message => { warnings++; console.warn('REVISAR  ' + message) }
const legacy = new Set([
  'Navbar.home', 'Navbar.about', 'Navbar.projects', 'Navbar.download_cv',
  'Hero.title', 'Hero.subtitle', 'Footer.description'
])
// La cabecera construye la ruta de descarga según el idioma activo.
const assets = new Set(['/docs/CV-Esau-Torres-ES.pdf', '/docs/Resume-Esau-Torres-EN.pdf'])
const references = new Map()
const labels = new Set(['aria-label', 'alt', 'title', 'placeholder', 'closeLabel', 'label'])
const languages = ['es', 'en']

// Limita la lectura a archivos del proyecto, también si hay enlaces simbólicos.
function localPath(name) {
  const full = realpathSync(resolve(root, name))
  if (!full.startsWith(root + sep)) throw new Error('Ruta fuera del proyecto')
  return full
}

let ts, icu
try {
  ts = (await import('typescript')).default
  icu = await import('@formatjs/icu-messageformat-parser')
} catch {
  console.error('PENDIENTE  Se requieren TypeScript y el analizador ICU de next-intl. Revisa la instalación local de npm.')
  process.exit(2)
}

function signature(message) {
  const parts = new Set()
  function collect(nodes) {
    for (const item of nodes) {
      if (item.type === icu.TYPE.literal || item.type === icu.TYPE.pound) continue
      const kind = item.pluralType ?? icu.TYPE[item.type]
      parts.add(kind + ':' + item.value)
      if (item.children) collect(item.children)
      if (item.options) {
        for (const [name, option] of Object.entries(item.options)) {
          if (item.type === icu.TYPE.select) parts.add(item.value + '=' + name)
          collect(option.value)
        }
      }
    }
  }
  collect(icu.parse(message))
  return [...parts].sort().join('|')
}

function catalog(lang) {
  const filename = 'messages/' + lang + '.json'
  const result = new Map()
  let raw
  try {
    raw = readFileSync(localPath(filename), 'utf8')
    JSON.parse(raw) // Rechaza comentarios y comas finales.
  } catch {
    fail(filename + ' ausente o con JSON inválido')
    return result
  }
  // El árbol conserva las claves duplicadas que JSON.parse sobrescribiría.
  function walk(node, prefix) {
    if (ts.isObjectLiteralExpression(node)) {
      const names = new Set()
      if (!node.properties.length) fail(filename + ' grupo vacío ' + prefix)
      for (const field of node.properties) {
        const name = field.name.text
        const key = prefix ? prefix + '.' + name : name
        if (!name.trim() || name.includes('.')) fail(filename + ' clave inválida ' + key)
        if (names.has(name)) fail(filename + ' clave duplicada ' + key)
        names.add(name)
        walk(field.initializer, key)
      }
      return
    }
    if (!prefix || !ts.isStringLiteral(node) || !node.text.trim()) {
      fail(filename + ' mensaje vacío o tipo incorrecto ' + prefix)
      return
    }
    if (!legacy.has(prefix) && !/^(ttl|txt)[1-9]\d*$/.test(prefix.split('.').at(-1))) {
      fail(filename + ' se esperaba ttlN o txtN en ' + prefix)
    }
    try { result.set(prefix, signature(node.text)) }
    catch { fail(filename + ' sintaxis ICU inválida en ' + prefix) }
  }
  walk(ts.parseJsonText(filename, raw).statements[0].expression, '')
  return result
}

const [es, en] = languages.map(catalog)
for (const key of new Set([...es.keys(), ...en.keys()])) {
  if (!es.has(key)) fail('Falta en ES ' + key)
  else if (!en.has(key)) fail('Falta en EN ' + key)
  else if (es.get(key) !== en.get(key)) fail('Variables o etiquetas ICU distintas en ' + key)
}

function inspect(file) {
  const code = readFileSync(localPath(file), 'utf8')
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true)
  const where = n => file + ':' + (source.getLineAndCharacterOfPosition(n.getStart(source)).line + 1)
  const jsxLines = new Set()
  function visit(n, scope) {
    // Reconoce las llamadas directas a useTranslations y getTranslations.
    if (ts.isBlock(n) || ts.isFunctionLike(n)) scope = new Map(scope)
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name)) {
      const value = n.initializer
      const call = value && ts.isAwaitExpression(value) ? value.expression : value
      const id = n.name.text
      scope.delete(id)
      if (call && ts.isCallExpression(call) && ['useTranslations', 'getTranslations'].includes(call.expression.getText(source))) {
        let arg = call.arguments[0]
        if (arg && ts.isObjectLiteralExpression(arg)) {
          arg = arg.properties.find(p => p.name?.getText(source) === 'namespace')?.initializer
        }
        if (!arg || ts.isStringLiteralLike(arg)) scope.set(id, arg?.text || '')
        else warn(where(n) + ' espacio de nombres dinámico')
      }
    }
    if (ts.isCallExpression(n)) {
      const fn = n.expression
      const id = ts.isPropertyAccessExpression(fn) ? fn.expression.getText(source) : fn.getText(source)
      if (scope.has(id)) {
        const key = n.arguments[0]
        if (key && ts.isStringLiteralLike(key)) {
          const full = [scope.get(id), key.text].filter(Boolean).join('.')
          references.set(full, where(n))
          if (!es.has(full) && !en.has(full)) fail(where(n) + ' clave inexistente ' + full)
        } else warn(where(n) + ' clave dinámica, revisar manualmente')
      }
    }
    if (ts.isStringLiteralLike(n) && /^\/(images|docs)\//.test(n.text)) {
      assets.add(n.text.split(/[?#]/)[0])
    }
    // Los nombres de tecnologías y las marcas también se notifican. No traducir a ciegas.
    if (ts.isJsxText(n) && /\p{L}/u.test(n.text.replace(/&[a-zA-Z0-9#]+;/g, ''))) {
      jsxLines.add(where(n))
    }
    if (ts.isVariableDeclaration(n) && n.name.getText(source) === 'metadata' &&
        n.initializer && ts.isObjectLiteralExpression(n.initializer)) {
      for (const field of n.initializer.properties) {
        if (field.initializer && ts.isStringLiteralLike(field.initializer) &&
            ['title', 'description'].includes(field.name.getText(source))) {
          warn(where(field) + ' metadato literal ' + field.name.getText(source))
        }
      }
    }
    if (ts.isJsxAttribute(n) && labels.has(n.name.getText(source)) &&
        n.initializer && ts.isStringLiteral(n.initializer) && n.initializer.text.trim()) {
      warn(where(n) + ' atributo literal ' + n.name.getText(source))
    }
    ts.forEachChild(n, child => visit(child, scope))
  }
  visit(source, new Map())
  for (const line of jsxLines) warn(line + ' texto literal en JSX')
}

function scan(dir) {
  for (const entry of readdirSync(localPath(dir), {withFileTypes: true})) {
    const file = dir + '/' + entry.name
    if (entry.isDirectory()) scan(file)
    else if (entry.isFile() && /\.[jt]sx?$/.test(file)) inspect(file)
  }
}
scan('src/app')

for (const url of assets) {
  const name = 'public' + url
  try {
    const file = localPath(name)
    if (relative(root, file).split(sep).join('/') !== name) throw new Error()
    if (!statSync(file).isFile() || !statSync(file).size) throw new Error()
    if (url.endsWith('.pdf') && readFileSync(file).subarray(0, 5).toString() !== '%PDF-') {
      fail('Falta la cabecera PDF en ' + name)
    }
  } catch { fail('Recurso ausente, vacío o ruta incorrecta ' + name) }
}
console.log('Mensajes ES ' + es.size + ' · EN ' + en.size + ' · claves usadas estáticas ' +
  references.size + ' · recursos locales ' + assets.size)
console.log('Errores ' + errors + ' · avisos de revisión manual ' + warnings)
console.log('Comprobación estática. Quedan fuera la validación editorial, el navegador, los tiempos y la auditoría de paquetes.')
process.exitCode = errors ? 1 : 0
