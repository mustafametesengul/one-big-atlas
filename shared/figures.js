const tint = color => `color-mix(in srgb, ${color} 22%, #171f30)`;
const box = (x,y,width,height,color='var(--line)',fill='#171f30') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="9" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
const text = (x,y,content,style='',color='var(--ink)') =>
  `<text x="${x}" y="${y}" class="${style}" style="fill:${color}">${content}</text>`;
const reveal = (step,content) => `<g data-step="${step}">${content}</g>`;
function pointer(points,color='var(--muted)') {
  const [[fromX,fromY],[x,y]] = points.slice(-2);
  const angle = Math.atan2(y-fromY,x-fromX)*180/Math.PI;
  return `<path d="M${points.map(point=>point.join(' ')).join('L')}" fill="none" stroke="${color}" stroke-width="2.5"/>
    <path d="M-8-5L0 0L-8 5Z" transform="translate(${x} ${y}) rotate(${angle})" fill="${color}"/>`;
}
const card = (x,y,width,height,title,detail,color) =>
  box(x,y,width,height,color) + text(x+width/2,y+height/2-6,title) +
  text(x+width/2,y+height/2+18,detail,'cell','var(--muted)');
// A box with its text in the middle. A box with a color is filled with a little of it.
const tile = (x,y,width,height,content,color='var(--line)',style='flow') =>
  box(x,y,width,height,color,color==='var(--line)' ? '#171f30' : tint(color)) +
  text(x+width/2,y+height/2+{digit:12,big:8,value:8,flow:5,cell:5}[style],content,style);
const line = (x1,y1,x2,y2,color='var(--muted)',width=2) =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
const dot = (x,y,color='var(--blue)',radius=10) =>
  `<circle cx="${x}" cy="${y}" r="${radius}" fill="${tint(color)}" stroke="${color}" stroke-width="2"/>`;
// Dots in rows. The middle of the first one is at x and y.
const dots = (x,y,rows,columns,color,gap=30,radius=10) => Array.from({length:rows*columns},(_,i)=>
  dot(x+i%columns*gap,y+Math.floor(i/columns)*gap,color,radius)).join('');
// Squares in rows, such as a sheet of 100, a bar of 10 or the area of a rectangle.
const squares = (x,y,rows,columns,size,color='var(--blue)') =>
  `<rect x="${x}" y="${y}" width="${columns*size}" height="${rows*size}" fill="${tint(color)}"/>
  <path d="${Array.from({length:columns+1},(_,i)=>`M${x+i*size} ${y}v${rows*size}`).join('')}${
    Array.from({length:rows+1},(_,i)=>`M${x} ${y+i*size}h${columns*size}`).join('')}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
// The digits of a number in columns, with the last one at x. A space leaves a column empty.
const digits = (x,y,number,color,gap=44) => [...String(number)].reverse().map((digit,i)=>
  digit===' ' ? '' : text(x-i*gap,y,digit,'digit',color)).join('');
const signed = number => String(number).replace('-','−');
// A number with a small exponent, and the text that follows on the normal line.
const power = (base,exponent,after='') => `${base}<tspan dy="-.6em" font-size=".65em">${exponent}</tspan>` +
  (after && `<tspan dy=".39em">${after}</tspan>`);
// A number line, and the function that finds the place of a number on it.
function numberLine(from,to,{y=220,left=40,right=500,every=1,label=every}={}) {
  const at = number => left+(number-from)/(to-from)*(right-left);
  let marks = '';
  for (let number=from; number<=to; number+=every) {
    marks += line(at(number),y-7,at(number),y+7);
    if ((number-from)%label===0) marks += text(at(number),y+32,signed(number),'flow','var(--muted)');
  }
  return {at,svg:line(left-15,y,right+15,y) + marks};
}
// A curved arrow from one place on a number line to another.
function hop(from,to,y,label,color='var(--write)',height=48) {
  const middle = (from+to)/2;
  const angle = Math.atan2(2*height,(to-from)/2)*180/Math.PI;
  return `<path d="M${from} ${y}Q${middle} ${y-2*height} ${to} ${y}" fill="none" stroke="${color}" stroke-width="2.5"/>
    <path d="M-9-5L0 0L-9 5Z" transform="translate(${to} ${y}) rotate(${angle})" fill="${color}"/>` +
    text(middle,y-height-10,label,'flow',color);
}
// The chapters of a course in courses.js, with the one that the reader is in.
function chapterList(course,current) {
  const chapters = Object.keys(courses[course].chapters);
  const step = Math.min(68,346/chapters.length);
  const height = step-Math.min(12,step/7);
  const top = 14+(346-chapters.length*step)/2;
  return chapters.map((title,i)=>{
    const y = top+i*step;
    const here = i+1===current;
    const color = here ? 'var(--blue)' : 'var(--line)';
    return box(40,y,460,height,color,here ? tint(color) : '#171f30') +
      text(70,y+height/2+5,i+1,'flow',here ? 'var(--blue)' : 'var(--muted)') +
      text(285,y+height/2+5,title,'flow',here ? 'var(--ink)' : 'var(--muted)');
  }).join('');
}
