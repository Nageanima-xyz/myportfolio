import { onMounted, nextTick } from 'vue'

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('vis'), i * 70)
        io.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.08 }
)

export function useReveal() {
  function observe() {
    nextTick(() => {
      document.querySelectorAll('.fi:not(.vis)').forEach((el) => io.observe(el))
    })
  }

  onMounted(observe)
  return { observe }
}
