import { Hoa } from 'hoa'
import { Mustache, mustache } from '../src/mustache.js'

const userTemplate = '<p>Hello, my name is {{name}}. I have {{kids.length}} kids:</p><ul>{{#kids}}{{> kid}}{{/kids}}</ul>'
const kidTemplate = '<li>{{name}} is {{age}}</li>'

const userTemplate2 = '<p>Hello, my name is <% name %>. I have <% kids.length %> kids:</p><ul><%# kids %><%> kid %><%/ kids %></ul>'
const kidTemplate2 = '<li><% name %> is <% age %></li>'

describe('hoa-mustache', () => {
  it('render success', async () => {
    const app = new Hoa()
    app.extend(mustache())
    app.use((ctx) => {
      ctx.res.body = ctx.render(
        userTemplate,
        {
          name: 'David',
          kids: [
            { name: 'Jack', age: 1 },
            { name: 'John', age: 2 }
          ]
        },
        { kid: kidTemplate }
      )
    })

    const res = await app.fetch(new Request('https://example.com/'))
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('<p>Hello, my name is David. I have 2 kids:</p><ul><li>Jack is 1</li><li>John is 2</li></ul>')
    expect(Object.keys(Mustache.templateCache._cache).length).toBe(2)
  })

  it('render success with string partial', async () => {
    const app = new Hoa()
    app.extend(mustache())
    app.use((ctx) => {
      ctx.res.body = ctx.render(
        userTemplate,
        {
          name: 'David',
          kids: [
            { name: 'Jack', age: 1 },
            { name: 'John', age: 2 }
          ]
        },
        { kid: 'kidTemplate' }
      )
    })

    const res = await app.fetch(new Request('https://example.com/'))
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('<p>Hello, my name is David. I have 2 kids:</p><ul>kidTemplatekidTemplate</ul>')
  })

  it('render fail', async () => {
    const app = new Hoa()
    app.extend(mustache())
    app.use((ctx) => {
      ctx.res.body = ctx.render(userTemplate)
    })

    const res = await app.fetch(new Request('https://example.com/'))
    expect(res.status).toBe(400)
    expect(await res.text()).toBe('No template or view')
  })

  it('options.cache', async () => {
    const app = new Hoa()
    app.extend(mustache({ cache: false }))
    app.use((ctx) => {
      ctx.res.body = ctx.render(
        userTemplate,
        {
          name: 'David',
          kids: [
            { name: 'Jack', age: 1 },
            { name: 'John', age: 2 }
          ]
        },
        { kid: kidTemplate }
      )
    })

    const res = await app.fetch(new Request('https://example.com/'))
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('<p>Hello, my name is David. I have 2 kids:</p><ul><li>Jack is 1</li><li>John is 2</li></ul>')
    expect(Mustache.templateCache).toBe(undefined)
  })

  it('options.tags', async () => {
    const app = new Hoa()
    app.extend(mustache({ tags: ['<%', '%>'] }))
    app.use((ctx) => {
      ctx.res.body = ctx.render(
        userTemplate2,
        {
          name: 'David',
          kids: [
            { name: 'Jack', age: 1 },
            { name: 'John', age: 2 }
          ]
        },
        { kid: kidTemplate2 }
      )
    })

    const res = await app.fetch(new Request('https://example.com/'))
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('<p>Hello, my name is David. I have 2 kids:</p><ul><li>Jack is 1</li><li>John is 2</li></ul>')
  })

  it('options.escape', async () => {
    const app = new Hoa()
    const entityMap = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
      '/': '&#x2F;',
      '`': '&#x60;',
      '=': '&#x3D;',
      ':': '&#x3A;',
      '(': '&#40;',
      ')': '&#41;'
    }
    app.extend(mustache({
      escape: (string) => {
        return String(string).replace(/[&<>"'`=/:()]/g, function fromEntityMap (s) {
          return entityMap[s]
        })
      }
    }))
    app.use(async (ctx) => {
      ctx.res.body = ctx.render('{{text}}', { text: await ctx.req.text() })
    })

    const res = await app.fetch(new Request('https://example.com/', {
      method: 'POST',
      body: '&<>"\'/`=:()'
    }))
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('&amp;&lt;&gt;&quot;&#39;&#x2F;&#x60;&#x3D;&#x3A;&#40;&#41;')
  })

  it('404', async () => {
    const app = new Hoa()
    app.extend(mustache())
    app.use((ctx) => {
      if (ctx.req.pathname === '/') {
        ctx.res.body = 'Hello, Hoa!'
      }
    })

    const res = await app.fetch(new Request('https://example.com/404'))
    expect(res.status).toBe(404)
    expect(await res.text()).toBe('')
  })
})
