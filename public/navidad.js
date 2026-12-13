(()=>{
if (Date.now() >= Date.parse('2027-01-07T00:00:00+01:00')) return
const box=document.querySelector('#postal')
if (!box || box.children.length) return
box.hidden=false
let seed=1234
const rand=()=> (seed=seed*16807%2147483647)/2147483647
let art='<ellipse cx="250" cy="557" rx="211" ry="25" fill="#32606b" opacity=".14" filter="url(#mist)"/><path d="M238 490h24v66h-24" fill="#734831"/>'
let lamps=[]
for(let j=0;j<10;j++){
 const y=498-j*43,w=192-j*17
 for(let k=0;k<76;k++){
 const t=(k%2?1:-1)*(1-Math.floor(k/2)/38),x=250+t*w, end=y+36*(1-t*t)+rand()*13
 let d='M250 '+(y-Math.min(102,y-79))+' Q'+(250+t*w*.48)+' '+(end-18)+' '+x+' '+end
 const c=['#154342','#0b3837','#226052','#286459','#133f3d'][Math.floor(rand()*5)]
 art+='<path d="'+d+' l'+(-t*18-9)+' -4 l6 10 Q'+(250+t*w*.25)+' '+(end-9)+' 250 '+(y-Math.min(102,y-79))+'" fill="'+c+'" stroke="'+c+'" stroke-width="2"/>'
 if(rand()<.38)art+='<path d="M'+x+' '+end+'l'+(-t*22)+' -9" stroke="#bfdad1" stroke-width="3" opacity=".52"/>'
 }
}
for(let j=0;j<7;j++){
 let w=172-j*24,y=473-j*59
 art+='<path d="M'+(250-w)+' '+y+' q'+w+' 70 '+2*w+' 0" fill="none" stroke="#b48b48" stroke-width="1.6"/>'
 for(let i=0;i<=2*w/17;i++){
 let t=i/Math.floor(2*w/17),x=250+w*(2*t-1),h=y+140*t*(1-t)
 lamps.push([x,h])
 }
 for(let i=0;i<w/44;i++){
 let x=250+(rand()*1.6-.8)*w
 art+='<circle cx="'+x+'" cy="'+(y-12+rand()*19)+'" r="'+(5+rand()*5)+'" fill="url(#ball)"/>'
 }
}
lamps.sort((a,b)=>b[1]-a[1])
for(const [x,y] of lamps)art+='<g class="luz"><circle cx="'+x+'" cy="'+y+'" r="23" fill="url(#oro)"/><circle cx="'+x+'" cy="'+y+'" r="3.6" fill="#fffddd"/></g>'
box.insertAdjacentHTML('beforeend',`<p class="fiesta">¡Feliz Navidad!</p><svg class="arbol" viewBox="0 0 500 600" aria-hidden="true"><defs>
<filter id="mist"><feGaussianBlur stdDeviation="10"/></filter>
<radialGradient id="ball" cx=".32" cy=".25" r=".78"><stop stop-color="#fff5c3"/><stop offset=".35" stop-color="#edbc65"/><stop offset="1" stop-color="#985021"/></radialGradient>
<radialGradient id="oro"><stop stop-color="#fffbc2"/><stop offset=".28" stop-color="#ffbf3e" stop-opacity=".8"/><stop offset="1" stop-color="#ffab23" stop-opacity="0"/></radialGradient></defs>${art}
<g class="estrella"><circle cx="250" cy="57" r="57" fill="url(#oro)"/><path fill="#ffe48d" stroke="#cc8b2d" stroke-width="2" d="M250 19L260 45L289 47L267 66L274 94L250 78L226 94L233 66L211 47L240 45Z"/><path fill="#fffbe0" d="M250 21L255 52L285 48L255 61L273 92L250 64L227 92L245 61L215 48L245 52Z"/></g></svg>`)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
const lights=box.querySelectorAll('.luz')
lights.forEach((g,i)=>g.animate([{opacity:.06},{opacity:1}],{delay:350+4400*i/lights.length,duration:260,fill:'both'}))
box.querySelector('.estrella').animate([{opacity:.08},{opacity:1}],{delay:5040,duration:650,fill:'both'})
}
})()