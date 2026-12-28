(()=>{
if (Date.now() >= Date.parse('2027-01-07T00:00:00+01:00')) return
const box=document.querySelector('#postal')
if (!box || box.children.length) return
box.hidden=false
box.innerHTML=`<svg viewBox="0 0 180 130" width="160" style="display:block;max-width:100%" role="img" aria-label="¡Feliz Año Nuevo 2027!">
<defs>
<linearGradient id="smpGold" x2="0" y2="1">
<stop stop-color="#885115"/><stop offset=".32" stop-color="#efbb53"/><stop offset=".46" stop-color="#ffe294"/><stop offset=".57" stop-color="#b97514"/><stop offset="1" stop-color="#975410"/>
</linearGradient>
<path id="smpSpark" d="M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12" fill="#d79c32"/>
</defs>
<text x="90" y="25" text-anchor="middle" fill="#12574f" font-family="Georgia,serif" font-size="19" font-style="italic">¡Feliz Año Nuevo!</text>
<g stroke="#c3954a" stroke-width=".8"><path d="M32 43H77 M103 43H148 M48 113H77 M103 113H132"/></g>
<g font-family="Georgia,serif" font-weight="bold" font-size="67" text-anchor="middle" stroke="#975812" stroke-width=".65">
${[...'2027'].map((d,i)=>`<text class="digit" x="${34.5+i*37}" y="98" fill="url(#smpGold)">${d}</text>`).join('')}
</g>
<g class="sparks"><use href="#smpSpark" x="90" y="43"/><use href="#smpSpark" x="90" y="113"/><use href="#smpSpark" x="10" y="53"/><use href="#smpSpark" x="170" y="96"/></g>
</svg>`
if(matchMedia('(prefers-reduced-motion: reduce)').matches || !box.animate) return
const loop={duration:5000,iterations:Infinity}
box.querySelectorAll('.digit').forEach((el,i)=>{
 const start=i*.1
 el.animate([
 {opacity:.45,offset:0}, {opacity:.45,offset:start},
 {opacity:1,filter:'drop-shadow(0 0 4px #ffcf52)',offset:start+.08},
 {filter:'none',opacity:1,offset:start+.18},
 {filter:'none',opacity:1,offset:.55+i*.045},
 {filter:'brightness(1.38) drop-shadow(0 0 3px #ffd45b)',opacity:1,offset:.61+i*.045},
 {filter:'none',opacity:1,offset:.69+i*.045},
 {opacity:1,offset:.91},{opacity:.45}
 ],loop)
})
box.querySelector('.sparks').animate([{opacity:.18},{opacity:.18,offset:.39},{opacity:1,offset:.48},{opacity:.55,offset:.6},{opacity:1,offset:.76},{opacity:.18}],loop)
})()
