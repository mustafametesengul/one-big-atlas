function parts() {
  return `<text x="230" y="190" class="digit" style="font-size:150px;fill:var(--read)">2</text>
    <text x="312" y="112" class="digit" style="font-size:72px;fill:var(--write)">5</text>` +
    text(78,136,'base','flow','var(--read)') + pointer([[106,131],[176,131]],'var(--read)') +
    text(462,92,'exponent','flow','var(--write)') + pointer([[414,87],[346,87]],'var(--write)') +
    reveal(1,text(270,272,'2 × 2 × 2 × 2 × 2','digit')) + reveal(3,text(270,330,'= 32','digit','var(--up)'));
}

function squareNumbers() {
  const size = 25;
  let x = 24;
  return [1,2,3,4,5].map((n,i)=>{
    const width = n*size;
    const left = x;
    x += width+32;
    const middle = left+width/2;
    return reveal(i,squares(left,220-width,n,n,size,i%2 ? 'var(--blue)' : 'var(--read)') +
      text(middle,258,power(n,2),'big') + text(middle,292,n*n,'big','var(--up)'));
  }).join('') + text(270,48,'Each number fills a square','flow','var(--muted)');
}

function cube() {
  const size = 38;
  const [ax,ay] = [size*.87,size*.5];
  const top = [180,52];
  // One face of the cube: 3 by 3 tiles along the directions u and v.
  const face = ([x,y],[ux,uy],[vx,vy],color) => Array.from({length:9},(_,i)=>{
    const [u,v] = [i%3,Math.floor(i/3)];
    return `<path d="M${x+u*ux+v*vx} ${y+u*uy+v*vy}l${ux} ${uy}l${vx} ${vy}l${-ux} ${-uy}Z" fill="${tint(color)}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;
  }).join('');
  const left = [top[0]-3*ax,top[1]+3*ay];
  const front = [top[0],top[1]+6*ay];
  return face(top,[ax,ay],[-ax,ay],'var(--up)') + face(left,[ax,ay],[0,size],'var(--blue)') +
    face(front,[ax,-ay],[0,size],'var(--read)') +
    text(408,110,'9 in each layer','flow','var(--up)') + text(408,144,'3 layers','flow','var(--blue)') +
    text(408,204,'3 × 3 × 3','big') + text(408,252,power(3,3,' = 27'),'digit','var(--up)') +
    text(180,336,'27 small cubes','flow','var(--muted)');
}

function doubling() {
  return [1,2,3,4,5,6,7,8].map(n=>{
    const value = 2**n;
    const x = 30+(n-1)*61;
    return reveal(n-1,`<rect x="${x}" y="${312-value}" width="48" height="${value}" rx="3" fill="${tint('var(--write)')}" stroke="var(--write)" stroke-width="2"/>` +
      text(x+24,302-value,value,'flow','var(--up)') + text(x+24,344,power(2,n),'flow'));
  }).join('') + text(180,60,'Every step doubles the last one','flow','var(--muted)');
}

function powersOfTen() {
  return [[1,'10','10'],[2,'10 × 10','100'],[3,'10 × 10 × 10','1,000'],[6,'10 × 10 × … × 10','1,000,000']].map(([exponent,product,value],i)=>{
    const y = 30+i*80;
    return reveal(i*2,box(20,y,500,64) + text(72,y+42,power(10,exponent),'big','var(--write)') +
      text(226,y+38,product,'flow','var(--muted)') + text(416,y+41,value,'big','var(--up)'));
  }).join('');
}

function downToZero() {
  return [[4,16],[3,8],[2,4],[1,2],[0,1]].map(([exponent,value],i)=>{
    const x = 14+i*107;
    const y = 50+i*48;
    return reveal(i*2,box(x,y,84,84,exponent ? 'var(--line)' : 'var(--up)') + text(x+42,y+36,power(2,exponent),'big') +
      text(x+42,y+70,value,'big','var(--up)')) +
      (i<4 ? reveal(i*2+1,pointer([[x+88,y+30],[x+149,y+30],[x+149,y+44]],'var(--write)') + text(x+126,y+18,'÷ 2','flow','var(--write)')) : '');
  }).join('');
}

function root() {
  return squares(60,76,7,7,32,'var(--read)') + text(172,56,'7','big','var(--up)') + text(38,196,'7','big','var(--up)') +
    text(172,332,'49 squares','flow','var(--muted)') + text(410,120,power(7,2,' = 49'),'digit') +
    pointer([[382,142],[382,206]],'var(--read)') + pointer([[438,206],[438,142]],'var(--write)') +
    text(338,180,'root','flow','var(--read)') + text(492,180,'square','flow','var(--write)') + text(410,246,'√49 = 7','digit','var(--up)');
}

function between() {
  const {at,svg} = numberLine(3,6,{y:200});
  return svg + [3,4,5,6].map(n=>text(at(n),176,`√${n*n}`,'big','var(--read)')).join('') +
    reveal(1,dot(at(Math.sqrt(20)),200,'var(--up)') + pointer([[at(Math.sqrt(20)),110],[at(Math.sqrt(20)),184]],'var(--up)') +
      text(at(Math.sqrt(20)),96,'√20','digit','var(--up)')) + text(270,300,'16 &lt; 20 &lt; 25','big') +
    text(270,336,'so √20 is between 4 and 5','flow','var(--muted)');
}

const slides = [
  {
    topic:'Multiplying again and again',
    story:`Multiplication is a short way to write 5 + 5 + 5. But what about 2 × 2 × 2 × 2 × 2? There’s a short way for this too: 2<sup>5</sup>. Read it as “2 to the power of 5”.
    <p>The large 2 is the <strong>base</strong>, the number that you multiply. The small 5 is the <strong>exponent</strong>. It says how many times the base appears. The result, 32, is a <strong>power</strong> of 2.</p>
    <p>Both words mean other things elsewhere. This base isn’t the number base from Place value, and in physics, power is how fast something uses energy.</p>`,
    label:'In 2 to the power of 5, 2 is the base and 5 is the exponent. It means 2 × 2 × 2 × 2 × 2 = 32',
    figure:parts
  },
  {
    topic:'Squared',
    story:`The exponent 2 has its own name. 5<sup>2</sup> is read “5 <strong>squared</strong>”, because 5 rows of 5 form a square. 5<sup>2</sup> = 5 × 5 = 25.
    <p>1, 4, 9, 16 and 25 are called <strong>square numbers</strong>. You already met them: they’re the purple line in the multiplication table.</p>
    <p>A common mistake is to read 5<sup>2</sup> as 5 × 2. The exponent doesn’t say “times 2”. It says that 5 appears twice.</p>`,
    label:'Squares with sides from 1 to 5 have 1, 4, 9, 16 and 25 tiles',
    figure:squareNumbers
  },
  {
    topic:'Cubed',
    story:`The exponent 3 has a name too. 3<sup>3</sup> is read “3 <strong>cubed</strong>”, because it counts the small blocks in a cube: 3 rows of 3 in each layer, and 3 layers.
    <p>3<sup>3</sup> = 3 × 3 × 3 = 27. Calculate it in steps: 3 × 3 = 9, and 9 × 3 = 27.</p>
    <p>For 4, 5 and larger exponents there are no special names, because there’s no picture as simple as a square or a cube.</p>`,
    label:'A cube of 3 by 3 by 3 blocks has 27 blocks',
    figure:cube
  },
  {
    topic:'Powers grow fast',
    story:`Fold a sheet of paper in half and it has 2 layers. Fold it again and there are 4, then 8. Every fold multiplies by 2, so after 8 folds there are 2<sup>8</sup> = 256 layers. That’s why it’s so hard to fold paper more than 7 times.
    <p>If you could go on, 42 folds would be thick enough to reach the Moon.</p>
    <p>When something keeps doubling, it looks slow at first and then gets out of hand. Diseases that spread and loans that nobody pays back work the same way.</p>`,
    label:'The powers of 2 from 2 to 256. Every bar is twice as high as the one before',
    figure:doubling
  },
  {
    topic:'Powers of ten',
    story:`Powers of ten are the easiest ones. The exponent tells you <strong>how many zeros</strong> follow the 1: 10<sup>3</sup> is 1,000 and 10<sup>6</sup> is a million.
    <p>These are also the places from Place value: ones, tens, hundreds and thousands. Every place is ten times the one to its right.</p>
    <p>Scientists use them for huge numbers. There are about 10<sup>11</sup> stars in our galaxy. That’s a 1 with 11 zeros, and it’s much easier to read this way.</p>`,
    label:'10 to the power of 1, 2, 3 and 6 is 10, 100, 1,000 and 1,000,000',
    figure:powersOfTen
  },
  {
    topic:'Exponents 1 and 0',
    story:`What is 2<sup>1</sup>? The 2 appears once, so it’s just 2. And 2<sup>0</sup>? It sounds as if the answer should be 0, but it’s <strong>1</strong>.
    <p>Follow the pattern. Each time the exponent gets smaller by 1, you divide by 2: 16, 8, 4, 2. The next step is 2 ÷ 2 = 1.</p>
    <p>It works the same way for other bases, so 10<sup>0</sup> = 1 too. That fits the ones at the end of every number.</p>`,
    label:'Going down from 2 to the power of 4, every step divides by 2: 16, 8, 4, 2 and 1',
    figure:downToZero
  },
  {
    topic:'Square roots',
    story:`Now go the other way. A square is made of 49 tiles. How long is its side? You need a number that makes 49 when you multiply it by itself: 7.
    <p>This number is the <strong>square root</strong> of 49. We write √49 = 7. Taking the square root undoes squaring.</p>
    <p>In computer science and in later math courses, <em>root</em> can mean other things, such as the root of a tree. Here it’s always a square root.</p>`,
    label:'A square of 49 tiles has sides of 7, so the square root of 49 is 7',
    figure:root
  },
  {
    topic:'Roots that don’t work out',
    story:`What is √20? No whole number works, because 4 × 4 = 16 is too small and 5 × 5 = 25 is too large. So √20 lies somewhere between 4 and 5.
    <p>20 is a little closer to 16 than to 25, so the root is a little closer to 4. For many questions, that’s already a good estimate.</p>
    <p>The numbers between the whole numbers come in the next course, Rational numbers. And √20 has one more surprise that you’ll meet later: no fraction is exactly equal to it.</p>`,
    label:'On the number line, the square root of 20 lies between 4 and 5',
    figure:between
  },
  {
    topic:'Check yourself',
    story:`Use paper where you need it, and look at the answer afterward.` + practice([
      ['4<sup>3</sup>','64. 4 × 4 = 16, and 16 × 4 = 64.'],
      ['Which is larger, 2<sup>5</sup> or 5<sup>2</sup>?','2<sup>5</sup> = 32 is larger than 5<sup>2</sup> = 25.'],
      ['Write 100,000 as a power of ten.','10<sup>5</sup>, because it has 5 zeros.'],
      ['√81','9, because 9 × 9 = 81.'],
      ['Between which two whole numbers is √50?','Between 7 and 8, because 7 × 7 = 49 and 8 × 8 = 64. It’s only a little more than 7.'],
      ['A square garden has 144 square tiles. How many tiles are along one side?','12, because 12 × 12 = 144.']
    ])
  }
];
