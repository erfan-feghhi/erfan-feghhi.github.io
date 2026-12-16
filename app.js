const projects = [
  {
    repo: '8-bit-Arithmetic-Logic-Unit',
    images: [['alu.jpg', '8-bit arithmetic circuit assembled on breadboards']],
    video: '8-Bit-Arithmetic-logic-Unit/video/2025-09-12%2018-35-01.mkv',
    title: '8-bit Arithmetic Logic Unit',
    summary: 'Arghavan Memari and I simulated an 8-bit circuit in Proteus, then built it on breadboards to add, subtract, and shift binary numbers.',
    tags: ['74LS', 'Digital Logic', 'Proteus']
  },
  {
    repo: 'ESP32-Smart-Home-LED-Control',
    images: [['esp.jpg', 'Model house for ESP32 lighting control'], ['wiring.jpg', 'ESP32 wiring inside the model house']],
    title: 'ESP32 Smart Lighting',
    summary: 'I used an ESP32 to host a local Wi-Fi network and a web page that switches four lights independently and shows their status.',
    tags: ['ESP32', 'Arduino', 'Web UI']
  },
  {
    repo: 'BJT-H-Bridge-Motor-Driver',
    images: [['angle.jpeg', 'Assembled H-bridge motor driver on a custom PCB']],
    title: 'H-Bridge Motor Driver',
    summary: 'Our team designed and tested a custom PCB that uses discrete transistors to drive a DC motor in either direction.',
    tags: ['BJT', 'PCB', 'Altium Designer']
  },
  {
    repo: 'STM32-Water-Tank-Control-System',
    images: [['tank.png', 'STM32 water tank controller simulation schematic']],
    video: 'video/dig.wmv',
    title: 'STM32 Tank Controller',
    summary: 'Our team simulated a controller in Proteus that monitors water level and temperature and adjusts pump speed and heater power using PWM.',
    tags: ['STM32', 'PWM', 'Proteus']
  },
  {
    repo: 'NE555-Digital-Pulse-Counter',
    images: [['counter.png', 'NE555 pulse counter with four seven-segment displays']],
    title: 'Digital Pulse Counter',
    summary: 'Arghavan Memari and I built a circuit that counts pulses for one second and displays the result on four seven-segment digits.',
    tags: ['NE555', 'CD4026', 'Proteus']
  }
]
const ongoing = [
  {
    title: 'Reinforcement Learning for Predictive Inverter Control',
    type: 'Paper in preparation',
    summary: 'I’m studying how reinforcement learning can improve prediction accuracy in an inverter’s predictive controller.'
  },
  {
    title: 'Rotary Inverted Pendulum',
    type: 'Control systems',
    summary: 'I’m implementing a PID controller on an Arduino to balance a rotary inverted pendulum in the upright position.'
  },
  {
    title: 'Vision-Based Line-Following Robot',
    type: 'Robotics',
    summary: 'I’m using OpenCV on an Orange Pi to locate a line in the camera feed and steer the robot along it.'
  }
]

const experience = [
  { title: 'Teaching Assistant', type: 'Digital Logic I', summary: 'Shahid Beheshti University · Dr. Pouladi' },
  { title: 'Teaching Assistant', type: 'Programming', summary: 'Shahid Beheshti University · Dr. Javadian' },
  { title: 'Electrical Engineering Student Association', type: 'Former Member', summary: 'Shahid Beheshti University' }
]

const skills = [
  ['chip','Digital & FPGA','VHDL, Xilinx Vivado, Digital Circuit Design, CMOS & IC Fundamentals'],
  ['board','Embedded Systems','Embedded C, STM32, STM32Cube, ESP32, Arduino, Raspberry Pi, Orange Pi, Node-RED'],
  ['wave','Control & Signal Processing','Digital Signal Processing (DSP), Control Systems, PID Design'],
  ['scope','Simulation & Analysis','LTspice, PSpice, Proteus, MATLAB, Simulink'],
  ['code','Programming & Tools','C, C++, Java, Linux, Bash Scripting, Git, GitHub'],
  ['web','Web Development','Web Design, Node.js, Embedded Web Interfaces']
]

const $ = s => document.querySelector(s)
const track = $('#track')
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`
function renderProject(p) {
  const url = 'https://github.com/erfan-feghhi/' + p.repo
  const demo = p.video ? `<a href="${url}/blob/main/${p.video}" target="_blank" rel="noopener">${icon('video')}Demo video (${p.video.split('.').pop().toUpperCase()})</a>` : ''
  return `
    <article class="card">
      <div class="art">
        ${p.images.map(([file,alt]) => `<button type="button" aria-label="Enlarge image: ${alt}" aria-haspopup="dialog">
          <img src="assets/${file}" alt="${alt}">${icon('zoom')}
        </button>`).join('')}
      </div>
      <div class="desc">
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tags">${p.tags.map(tag => '<span>'+tag+'</span>').join('')}</div>
        <div class="resources">
          <a target="_blank" rel="noopener" href="${url}">${icon('github')}GitHub</a>
          ${demo}
        </div>
      </div>
    </article>`
}
function renderEntries(selector, entries) {
  $(selector).innerHTML = entries.map(({title,type,summary}) => `
    <article>
      <div class="category">${type}</div>
      <div><h3>${title}</h3><p>${summary}</p></div>
    </article>`).join('')
}
function render() {
  track.innerHTML = projects.map(renderProject).join('')
  renderEntries('#experience .entries', experience)
  renderEntries('#ongoing .entries', ongoing)
  $('#ongoing').hidden = $('#current-link').hidden = ongoing.length === 0
  $('#skillGrid').innerHTML = skills.map(([id,title,list])=>`
    <div>${icon(id)}<h3>${title}</h3><p>${list}</p></div>`).join('')
  highlight()
}
const viewer = $('#viewer')
track.addEventListener('click', event => {
  const source = event.target.closest('.art button')?.querySelector('img')
  if (!source) return
  $('#viewer img').src = source.src
  $('#viewer img').alt = source.alt
  $('#caption').textContent = source.alt
  viewer.showModal()
})
$('#viewer button').onclick = () => viewer.close()
viewer.onclick = event => { if (event.target === viewer) viewer.close() }
const navLinks = [...document.querySelectorAll('nav a')]
function highlight(){
  const current = navLinks.filter(link=>link.offsetWidth).filter(link=>$(link.hash).getBoundingClientRect().top <= Math.max(100,innerHeight*.32)).pop() || navLinks[0]
  navLinks.forEach(link=>link===current ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'))
}
window.addEventListener('scroll',highlight,{passive:true})
function toggleMenu(show){
  $('#nav').classList.toggle('open',show)
  $('#menu').setAttribute('aria-expanded',show)
  if (show) highlight()
}
$('#menu').onclick = () => toggleMenu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{ if (!e.target.closest('#menu')) toggleMenu(false) })
document.addEventListener('keydown',e=>{ if(e.key==='Escape' && $('#nav').classList.contains('open')){toggleMenu(false);$('#menu').focus()} })
render()
