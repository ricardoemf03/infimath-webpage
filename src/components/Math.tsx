import katex from 'katex'
export function MathFormula({ tex, className = '', display = false }: { tex: string; className?: string; display?: boolean }) {
  return <span className={'math-formula ' + className} dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { throwOnError: false, displayMode: display, output: 'htmlAndMathml', trust: false }) }} />
}
