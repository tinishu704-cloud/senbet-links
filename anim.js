const $$=s=>document.querySelector(s);
const line='Websites for every field, ready in minutes.';let ti=0;(function type(){$$('#type').textContent=line.slice(0,++ti);if(ti<line.length)setTimeout(type,45)})();
const cv=$$('#net'),x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let N=[];
function size(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight;N=Array.from({length:Math.min(80,cv.width/14)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,a:Math.random()-.5,b:Math.random()-.5}))}
function move(){x.clearRect(0,0,cv.width,cv.height);N.forEach((p,i)=>{p.x+=p.a*.6;p.y+=p.b*.6;if(p.x<0||p.x>cv.width)p.a*=-1;if(p.y<0||p.y>cv.height)p.b*=-1;x.fillStyle='#5ce08a';x.fillRect(p.x,p.y,2,2);N.slice(i+1).forEach(q=>{const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<130){x.strokeStyle=`rgba(92,224,138,${(1-d/130)*.28})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}})});if(!still)requestAnimationFrame(move)}
size();onresize=size;move();
