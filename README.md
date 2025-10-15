## @hoajs/mustache

A Mustache-based view renderer for Hoa.

## Installation

```bash
$ npm i @hoajs/mustache --save
```

## Quick Start

```js
import { Hoa } from 'hoa'
import { mustache} from '@hoajs/mustache'

const app = new Hoa()
app.extend(mustache())

const userTemplate = '<p>Hello, my name is {{name}}. I have {{kids.length}} kids:</p><ul>{{#kids}}{{> kid}}{{/kids}}</ul>'
const kidTemplate = '<li>{{name}} is {{age}}</li>'

app.use(async (ctx) => {
  const html = ctx.render(
    userTemplate,
    {
      name: 'David',
      kids: [
        { name: 'Jack', age: 18 },
        { name: 'John', age: 20 }
      ]
    },
    {
      kid: kidTemplate
    }
  )

  ctx.res.body = html
})

export default app
```

## Documentation

The documentation is available on [hoa-js.com](https://hoa-js.com/middleware/view/mustache.html)

## Test (100% coverage)

```sh
$ npm test
```

## License

MIT
