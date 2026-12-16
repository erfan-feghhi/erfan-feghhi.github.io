const viewer = document.querySelector('#viewer')
document.addEventListener('click', event => {
  const source = event.target.closest('.art button')?.querySelector('img')
  if (!source) return
  document.querySelector('#viewer img').src = source.src
  document.querySelector('#viewer img').alt = source.alt
  document.querySelector('#caption').textContent = source.alt
  viewer.showModal()
})
document.querySelector('#viewer button').onclick = () => viewer.close()
viewer.onclick = event => { if (event.target === viewer) viewer.close() }
