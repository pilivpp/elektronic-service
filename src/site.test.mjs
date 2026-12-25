import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { business } from './data.mjs'

const root = new URL('../docs/', import.meta.url)
function list(dir) {
  return readdirSync(dir,{withFileTypes:true}).flatMap(item=>{
    const url = new URL(item.name+(item.isDirectory()?'/':''),dir)
    return item.isDirectory()?list(url):[url]
  })
}
const read = file => readFileSync(file,'utf8')
const pages = list(root).filter(file=>file.pathname.endsWith('index.html'))

test('podgląd zawiera komplet stron',()=>{
  assert.equal(pages.length,14)
  assert.ok(existsSync(new URL('.nojekyll',root)))
  assert.equal(new Set(pages.map(page=>read(page).match(/<title>(.+?)<\/title>/)[1])).size,pages.length)
})
for (const file of pages) {
  test(file.href.substring(root.href.length),()=>{
    const page=read(file)
    assert.equal(page.match(/<h1>/g)?.length,1)
    assert.match(page,/<meta name="robots" content="noindex, nofollow">/)
    assert.ok(page.includes(`href="tel:${business.tel}"`))
    const ids=Array.from(page.matchAll(/ id="(.*?)"/g),m=>m[1])
    assert.equal(ids.length,new Set(ids).size)
    for (const [,id] of page.matchAll(/ aria-controls="(.*?)"/g)) assert.ok(ids.includes(id),id)
    for (const [,href] of page.matchAll(/ (?:href|src|srcset)="([^"]*)"/g)) {
      if (/^(https:|tel:|mailto:)/.test(href)) continue
      assert.ok(href && !href.startsWith('/'),href)
      const target = new URL(href,file)
      const id=target.hash.slice(1)
      target.hash=''
      if(target.pathname.endsWith('/')) target.pathname+='index.html'
      assert.ok(target.href.startsWith(root.href) && existsSync(target), href)
      if(id) assert.ok(read(target).includes(`id="${id}"`),href)
    }
  })
}
