const picture = (label, shape) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="#14213d">${shape}</svg>`
  return { label, style: { background: `#fff url("data:image/svg+xml,${encodeURIComponent(svg)}") center / 80% 80% no-repeat` } }
}

const options = [
  picture('circle', '<circle cx="50" cy="50" r="45"/>'),
  picture('square', '<rect x="10" y="10" width="80" height="80"/>'),
  picture('triangle', '<polygon points="50,8 95,90 5,90"/>'),
  picture('rectangle', '<rect x="2" y="25" width="96" height="50"/>'),
]

export default {
  id: 'shapes',
  title: 'Shapes',
  questions: options.map((o) => ({ prompt: `Tap the ${o.label}`, answer: o.label, options })),
}
