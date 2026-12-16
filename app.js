const projects = [
  {
    "repo": "STM32-Water-Tank-Control-System",
    "images": [
      [
        "tank.png",
        "STM32 water tank controller simulation schematic"
      ]
    ],
    "video": "video/dig.wmv",
    "title": "STM32 Water Tank Controller",
    "summary": "Our team simulated two control loops on an STM32. One regulates the water level through a pump, while the other adjusts heater power to control temperature.",
    "tags": [
      "STM32F103",
      "PWM",
      "Proteus"
    ],
    "slug": "stm32-tank",
    "date": "Autumn 2025",
    "featured": true
  },
  {
    "repo": "ESP32-Smart-Home-LED-Control",
    "images": [
      [
        "esp.jpg",
        "Model house for ESP32 lighting control"
      ],
      [
        "wiring.jpg",
        "ESP32 wiring inside the model house"
      ]
    ],
    "title": "ESP32 Smart Lighting",
    "summary": "I built a model house with four independently controlled lights. The ESP32 hosts both the Wi-Fi network and the control page, so the system works without a router.",
    "tags": [
      "ESP32",
      "Arduino",
      "Web UI"
    ],
    "slug": "esp32-lighting",
    "date": "Autumn 2025",
    "featured": true
  },
  {
    "repo": "8-bit-Arithmetic-Logic-Unit",
    "images": [
      [
        "alu.jpg",
        "8-bit arithmetic circuit assembled on breadboards"
      ]
    ],
    "video": "8-Bit-Arithmetic-logic-Unit/video/2025-09-12%2018-35-01.mkv",
    "title": "8-bit Arithmetic Logic Unit",
    "summary": "We built an 8-bit circuit from 74LS logic chips. Two control bits select addition, subtraction or a one-bit shift in either direction.",
    "tags": [
      "74LS",
      "Digital Logic",
      "Proteus"
    ],
    "slug": "8-bit-alu",
    "date": "Spring 2025"
  },
  {
    "repo": "BJT-H-Bridge-Motor-Driver",
    "images": [
      [
        "angle.jpeg",
        "Assembled H-bridge motor driver on a custom PCB"
      ]
    ],
    "title": "H-Bridge Motor Driver",
    "summary": "Our team designed and assembled a custom H-bridge PCB. A manual switch changes the polarity across a DC motor so it can turn in either direction.",
    "tags": [
      "BJT",
      "PCB",
      "Altium Designer"
    ],
    "slug": "motor-driver",
    "date": "Spring 2025"
  },
  {
    "repo": "NE555-Digital-Pulse-Counter",
    "images": [
      [
        "counter.png",
        "NE555 pulse counter with four seven-segment displays"
      ]
    ],
    "title": "Digital Pulse Counter",
    "summary": "We built a four-digit pulse counter that opens a one-second counting window, then holds the result on seven-segment displays.",
    "tags": [
      "NE555",
      "CD4026",
      "Proteus"
    ],
    "slug": "pulse-counter",
    "date": "Spring 2025"
  },
  {
    "title": "Rotary Inverted Pendulum",
    "summary": "I’m implementing a PID controller on an Arduino to balance a rotary inverted pendulum in the upright position.",
    "slug": "rotary-pendulum",
    "date": "In progress",
    "tags": [
      "Arduino",
      "PID",
      "Feedback control"
    ]
  },
  {
    "title": "Vision-Based Line-Following Robot",
    "summary": "I’m using OpenCV on an Orange Pi to locate a line in the camera feed and steer the robot along it.",
    "slug": "line-following-robot",
    "date": "In progress",
    "tags": [
      "Orange Pi",
      "OpenCV",
      "Computer vision"
    ]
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
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`
function renderProject(p) {
  const url = 'https://github.com/erfan-feghhi/' + p.repo
  const details = 'projects/' + p.slug + '.html'
  const demo = p.video ? `<a href="${url}/blob/main/${p.video}" target="_blank" rel="noopener">${icon('video')}Demo video (${p.video.split('.').pop().toUpperCase()})</a>` : ''
  return `
    <article class="card" id="${p.slug}">
      <div class="art">
        ${p.images.map(([file,alt]) => `<button type="button" aria-label="Enlarge image: ${alt}" aria-haspopup="dialog">
          <img src="assets/${file}" alt="${alt}">${icon('zoom')}
        </button>`).join('')}
      </div>
      <div class="desc">
        <div class="date">${p.date}</div>
        <h3><a href="${details}">${p.title}</a></h3>
        <p>${p.summary}</p>
        <div class="tags">${p.tags.map(tag => '<span>'+tag+'</span>').join('')}</div>
        <div class="resources">
          <a class="details" href="${details}" aria-label="View ${p.title} details">View project ${icon('arrow')}</a>
          <a target="_blank" rel="noopener" href="${url}">${icon('github')}GitHub</a>
          ${demo}
        </div>
      </div>
    </article>`
}

function render() {
  $('#featured').innerHTML = projects.filter(p=>p.featured).map(renderProject).join('')
  $('#track').innerHTML = projects.filter(p=>p.repo && !p.featured).map(renderProject).join('')
  const ongoing = projects.filter(p=>p.date==='In progress')
  $('#ongoing .entries').innerHTML = ongoing.map(p => `
    <article id="${p.slug}">
      <div class="category">${p.date}</div>
      <div><h3><a href="projects/${p.slug}.html">${p.title} ${icon('arrow')}</a></h3><p>${p.summary}</p></div>
    </article>`).join('')
  $('#ongoing').hidden = $('#current-link').hidden = ongoing.length===0
  $('#experience .entries').innerHTML = experience.map(({title,type,summary}) => `
    <article>
      <div class="category">${type}</div>
      <div><h3>${title}</h3><p>${summary}</p></div>
    </article>`).join('')
  $('#skillGrid').innerHTML = skills.map(([id,title,list])=>`
    <div>${icon(id)}<h3>${title}</h3><p>${list}</p></div>`).join('')
  highlight()
}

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
