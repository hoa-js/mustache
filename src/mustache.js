import Mustache from 'mustache'

const defaultOptions = {
  cache: true,
  tags: Mustache.tags,
  escape: Mustache.escape
}

export function mustache (options = {}) {
  options = { ...defaultOptions, ...options }

  if (!options.cache) {
    // Disable template cache
    Mustache.templateCache = undefined
  }
  Mustache.tags = options.tags
  Mustache.escape = options.escape

  return function hoaMustacheExtension (app) {
    app.HoaContext.prototype.render = function render (template, view, partials) {
      if (!template || !view) {
        this.throw(400, 'No template or view')
      }

      return Mustache.render(template, view, partials)
    }
  }
}

export { mustache as default, Mustache }
