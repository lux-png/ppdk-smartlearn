const swatch = (label, hex) => ({ label, style: { background: hex } })

const options = [
  swatch('red', '#d62828'),
  swatch('blue', '#1d5fd1'),
  swatch('yellow', '#ffd60a'),
  swatch('green', '#2b9348'),
]

export default {
  id: 'colours',
  title: 'Colours',
  questions: options.map((o) => ({ prompt: `Tap ${o.label}`, answer: o.label, options })),
}
