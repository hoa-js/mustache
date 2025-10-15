// Type definitions for @hoajs/mustache
// Project: https://github.com/hoa-js/mustache
// Definitions by: nswbmw

/// <reference types="mustache" />

import type { HoaExtension } from 'hoa'

export interface MustacheOptions {
  /** Enable template caching (default: true) */
  cache?: boolean
  /** Custom tag delimiters, e.g., ['<%', '%>'] */
  tags?: [string, string]
  /** Custom escape function for HTML-safe output */
  escape?: (value: string) => string
}

export declare function mustache (options?: MustacheOptions): HoaExtension

/** Re-export Mustache runtime for consumers */
export const Mustache: typeof import('mustache')

export default mustache

/** Module augmentation: add render helper to Context */
declare module 'hoa' {
  interface HoaContext {
    /** Render a template string and return HTML string */
    render (template: string, view: Record<string, any>, partials?: Record<string, string>): string
  }
}