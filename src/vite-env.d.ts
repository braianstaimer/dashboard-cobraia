/// <reference types="vite/client" />

declare module '*.txt?raw' {
  const content: string
  export default content
}

declare module 'pdf-parse/lib/pdf-parse.js' {
  import type { Result, Options } from 'pdf-parse'
  export default function pdfParse(buffer: Buffer, options?: Options): Promise<Result>
}
