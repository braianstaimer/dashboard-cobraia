declare module 'pdf-parse/lib/pdf-parse.js' {
  import type { Result, Options } from 'pdf-parse'
  export default function pdfParse(buffer: Buffer, options?: Options): Promise<Result>
}
