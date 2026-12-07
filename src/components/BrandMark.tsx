// Ícone da marca: retângulo amarelo arredondado com recorte de notch no topo (28×19).
export function NotchMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={(size * 19) / 28}
      viewBox="0 0 28 19"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', flex: 'none' }}
    >
      <path
        d="M0 6 Q0 0 6 0 H9.5 Q10 0 10 0.5 V2.5 Q10 4 11.5 4 H16.5 Q18 4 18 2.5 V0.5 Q18 0 18.5 0 H22 Q28 0 28 6 V13 Q28 19 22 19 H6 Q0 19 0 13 Z"
        fill="#F5D547"
      />
    </svg>
  )
}

// Símbolo do Windows: 4 quadrados 2×2, na cor do texto atual (currentColor).
export function WindowsIcon({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="6.5" height="6.5" rx="0.8" fill="currentColor" />
      <rect x="8.5" y="1" width="6.5" height="6.5" rx="0.8" fill="currentColor" />
      <rect x="1" y="8.5" width="6.5" height="6.5" rx="0.8" fill="currentColor" />
      <rect x="8.5" y="8.5" width="6.5" height="6.5" rx="0.8" fill="currentColor" />
    </svg>
  )
}

// Triângulo de queijo que substitui a letra "A" do wordmark: altura = altura de maiúscula (0.72em).
function CheeseA() {
  return (
    <svg
      viewBox="0 0 20 18"
      aria-hidden="true"
      focusable="false"
      style={{ height: '0.72em', width: '0.8em', margin: '0 0.06em', flex: 'none' }}
    >
      <path d="M10 1 L19 17 H1 Z" fill="#F5D547" />
      <path d="M10 1 L19 17 L17.4 17 L10 3.6 Z" fill="#D99B26" />
      <circle cx="8" cy="11" r="1.1" fill="#8C5A10" />
      <circle cx="12.4" cy="11.6" r="1" fill="#8C5A10" />
      <circle cx="6.8" cy="14.6" r="1.1" fill="#8C5A10" />
      <circle cx="11.4" cy="14.6" r="1" fill="#8C5A10" />
    </svg>
  )
}

// Wordmark "NotchFyu" + triângulo de queijo + "i", em branco semibold, sem espaços extras.
export function BrandWordmark() {
  return (
    <span className="brand-word">
      <span aria-hidden="true">NotchFyu</span>
      <CheeseA />
      <span aria-hidden="true">i</span>
      <span className="sr-only">NotchFyuAi</span>
    </span>
  )
}
