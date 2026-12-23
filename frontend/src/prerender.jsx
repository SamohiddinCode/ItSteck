import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { I18nProvider } from './i18n'
import PublicLayout from './components/layout/PublicLayout'
import Landing from './pages/Landing'
import Courses from './pages/Courses'
import About from './pages/About'
import Business from './pages/Business'
import Apply from './pages/Apply'
import CareerTest from './pages/CareerTest'
import Verify from './pages/Verify'
import { pages, languages, metadata, prefix, urlFor } from './seo'

const template = readFileSync('dist/index.html','utf8')
const components = { '/': Landing, '/courses': Courses, '/about': About, '/business': Business, '/apply': Apply, '/test': CareerTest, '/verify': Verify }
const shells = ['/course','/terms','/privacy','/admin','/admin/login','/admin/courses','/admin/teachers','/admin/certificates','/admin/leads','/admin/promotions','/admin/users','/admin/site']
const urls = []
for (const lang of languages) {
  for (const path of [...Object.keys(pages), ...shells]) {
    const {title,tags,schema} = metadata(path,lang)
    const head = renderToStaticMarkup(<>
      <title>{title}</title>
      {tags.map(([Tag,attrs],i)=><Tag key={i} data-seo="" {...attrs} />)}
      {schema && <script type="application/ld+json" data-seo="" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />}
    </>)
    const Page = components[path]
    let content = ''
    if (Page) {
      const address = urlFor(path,lang)
      urls.push(address)
      content = renderToStaticMarkup(
        <I18nProvider initialLang={lang}>
          <MemoryRouter initialEntries={[new URL(address).pathname]} basename={prefix(lang) || '/'}>
            <Routes><Route element={<PublicLayout />}><Route path={path} element={<Page />} /></Route></Routes>
          </MemoryRouter>
        </I18nProvider>
      ).replace(/opacity:0(?=;|")/g, 'opacity:1').replace(/transform:translateY\([^)]+\)/g,'transform:none')
      if (!content.includes('<h1')) throw new Error('Missing heading at ' + address)
    }
    const dir = 'dist' + prefix(lang) + path
    mkdirSync(dir,{recursive:true})
    writeFileSync(dir + '/index.html',template.replace('lang="ru"', 'lang="'+lang+'"')
      .replace(/<title>.*?<\/title>/,()=>head)
      .replace('<div id="root"></div>',()=>'<div id="root">'+content+'</div>'))
  }
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+urlFor('/','ru')+'sitemap.xml\n')
