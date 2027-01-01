function share() {
  const plate = i => 100+i*170;
  return [0,1,2].map(i=>`<ellipse cx="${plate(i)}" cy="150" rx="74" ry="66" fill="#171f30" stroke="var(--line)" stroke-width="2"/>`).join('') +
    Array.from({length:12},(_,i)=>{
      const round = Math.floor(i/3);
      return reveal(i/2,dot(plate(i%3)-20+round%2*40,130+Math.floor(round/2)*40,'var(--write)',14));
    }).join('') + [0,1,2].map(i=>text(plate(i),248,4,'digit')).join('') +
    text(270,320,'12 ÷ 3 = 4','digit','var(--up)');
}

function boxes() {
  return [0,1,2,3,4].map(i=>{
    const x = 12+i*105;
    return reveal(i,box(x,80,96,136,'var(--read)') + dots(x+31,110,3,2,'var(--write)',36,14) + text(x+48,250,i+1,'big','var(--read)'));
  }).join('') + text(270,44,'How many boxes of 6 for 30 eggs?','flow') + text(270,320,'30 ÷ 6 = 5','digit','var(--up)');
}

function undo() {
  return dots(70,100,4,6,'var(--read)',38,14) + text(165,62,'6 in a row','flow','var(--muted)') +
    text(165,262,'4 rows','flow','var(--muted)') + text(165,300,'24 in all','flow','var(--muted)') +
    tile(330,70,180,60,'4 × 6 = 24','var(--line)','big') +
    reveal(1,tile(330,150,180,60,'24 ÷ 6 = 4','var(--up)','big')) + reveal(2,tile(330,230,180,60,'24 ÷ 4 = 6','var(--up)','big'));
}

function leftOver() {
  return [0,1,2].map(i=>reveal(i,box(20+i*130,70,116,116,'var(--read)') + dots(58+i*130,108,2,2,'var(--read)',40,14))).join('') +
    reveal(3,dots(442,128,1,2,'var(--write)',44,14)) + text(202,222,'3 groups of 4','flow','var(--read)') +
    text(464,222,'2 left','flow','var(--write)') + text(270,300,'14 ÷ 4 = 3 remainder 2','big','var(--up)');
}

function evenOdd() {
  const pairs = (y,count,color) => Array.from({length:count},(_,i)=>
    box(150+i*66,y-44,50,88,color) + dot(175+i*66,y-20,color,13) + dot(175+i*66,y+20,color,13)).join('');
  return text(66,96,8,'digit') + text(66,122,'even','flow','var(--up)') + pairs(92,4,'var(--up)') +
    text(66,226,7,'digit') + text(66,252,'odd','flow','var(--write)') + pairs(222,3,'var(--write)') + dot(373,222,'var(--down)',13) +
    text(456,227,'no partner','flow','var(--down)') + text(270,312,'Even: the last digit is 0, 2, 4, 6 or 8','flow','var(--muted)') +
    text(270,342,'Odd: the last digit is 1, 3, 5, 7 or 9','flow','var(--muted)');
}

function byZero() {
  return text(270,64,'6 ÷ 0 = ?','digit') + text(270,110,'Which number times 0 makes 6?','flow','var(--muted)') +
    [1,6,1000].map((number,i)=>{
      const y = 134+i*62;
      return reveal(i,box(110,y,320,50) + text(230,y+33,`${number.toLocaleString('en')} × 0 = 0`,'big') + text(392,y+32,'no','flow','var(--down)'));
    }).join('') + reveal(4,text(270,352,'No number works','flow','var(--down)'));
}

// Long division on paper, worked out step by step.
function longDivision(dividend,divisor) {
  const gap = 42;
  const left = 150;
  const at = i => left+i*gap;
  const number = [...String(dividend)];
  let y = 100;
  let rest = 0;
  let round = 0;
  let steps = '';
  let quotient = '';
  number.forEach((digit,i)=>{
    rest = rest*10+Number(digit);
    const times = Math.floor(rest/divisor);
    if (!times && !quotient) return;
    if (quotient) steps += reveal(round*3-1,digits(at(i),y,rest,'var(--ink)',gap));
    const product = times*divisor;
    const width = String(rest).length;
    quotient += times;
    steps += reveal(round*3,text(at(i),48,times,'digit','var(--up)') + digits(at(i),y+38,product,'var(--read)',gap) +
      line(at(i-width+1)-18,y+48,at(i)+18,y+48,'var(--muted)') +
      text(426,y+32,`${divisor} fits ${times} times in ${rest}`.replace('1 times','once').replace('2 times','twice'),'flow','var(--muted)'));
    rest -= product;
    y += 80;
    round++;
  });
  return digits(left-40,100,divisor,'var(--write)',22) +
    `<path d="M${left-20} 112Q${left-10} 86 ${left-20} 60H${at(number.length-1)+24}" fill="none" stroke="var(--ink)" stroke-width="3"/>` +
    digits(at(number.length-1),100,dividend,'var(--ink)',gap) + steps +
    reveal(round*3-1,digits(at(number.length-1),y,rest,'var(--ink)',gap));
}

function largeDivisor() {
  return longDivision(391,17) + text(426,84,'17, 34, 51, 68, …','flow','var(--write)') +
    text(270,344,'391 ÷ 17 = 23','big','var(--up)');
}

const slides = [
  {
    topic:'Sharing',
    story:`Three friends share 12 cookies. Give one to each friend, then another one to each, until none are left. Everybody gets 4.
    <p>This is <strong>division</strong>: 12 ÷ 3 = 4. The number that you divide, 12, is the <strong>dividend</strong>. The number that you divide by, 3, is the <strong>divisor</strong>. The result, 4, is the <strong>quotient</strong>.</p>
    <p>Sharing has to be fair. In division, everybody gets the same amount.</p>`,
    label:'12 cookies on 3 plates, with 4 on each plate',
    figure:share
  },
  {
    topic:'How many groups?',
    story:`Division answers a second question too. You have 30 eggs, and 6 fit in a box. How many boxes do you need?
    <p>Nobody is sharing anything here. You know the size of a group and want to know <strong>how many groups</strong> there are. But it’s the same calculation: 30 ÷ 6 = 5.</p>
    <p>So whenever you ask “how often does this fit in there?”, you’re looking for a quotient.</p>`,
    label:'30 eggs fill 5 boxes of 6',
    figure:boxes
  },
  {
    topic:'Undoing multiplication',
    story:`Division undoes multiplication, the way subtraction undoes addition. If 4 rows of 6 make 24, then 24 in rows of 6 make 4 rows.
    <p>So you already know the answers to many divisions. For 56 ÷ 8, ask: 8 times what is 56? The multiplication table says 7.</p>
    <p>Every product in the table gives you two divisions for free.</p>`,
    label:'4 rows of 6 dots. 4 × 6 = 24, so 24 ÷ 6 = 4 and 24 ÷ 4 = 6',
    figure:undo
  },
  {
    topic:'Remainders',
    story:`Often it doesn’t work out exactly. 14 dots make 3 groups of 4, and 2 dots are left. What’s left is the <strong>remainder</strong>. It’s always smaller than the divisor, because otherwise you could make another group.
    <p>What to do with it depends on the question. If 14 people go by car and 4 fit in each, 3 cars aren’t enough, so you need a fourth one. If you make teams of 4 from 14 people, you get only 3 teams.</p>`,
    label:'14 dots make 3 groups of 4, and 2 dots are left',
    figure:leftOver
  },
  {
    topic:'Even and odd',
    story:`Divide a number by 2. If nothing is left, it’s an <strong>even number</strong>. If 1 is left, it’s an <strong>odd number</strong>.
    <p>In other words, an even number of people can walk in pairs. With an odd number, one person walks alone.</p>
    <p>For large numbers, only the last digit matters. The tens, hundreds and all other places can always be split into pairs. So 7,358 is even and 2,461 is odd.</p>`,
    label:'8 dots make 4 pairs, so 8 is even. 7 dots make 3 pairs and one is left, so 7 is odd',
    figure:evenOdd
  },
  {
    topic:'Dividing by zero',
    story:`What is 6 ÷ 0? Turn it around: which number times 0 makes 6? There is none, because any number times 0 is 0. So 6 ÷ 0 has no answer, and a calculator shows an error.
    <p>The same goes for every other number, and for 0 ÷ 0. There, every number would work, so the question doesn’t have one answer either. That’s why <strong>you can’t divide by zero</strong>.</p>
    <p>Dividing zero is fine, though. If 6 people share 0 cookies, everybody gets 0: 0 ÷ 6 = 0.</p>`,
    label:'6 ÷ 0 has no answer, because every number times 0 is 0 and never 6',
    figure:byZero
  },
  {
    topic:'Long division',
    story:`<strong>Long division</strong> shares a large number place by place. Unlike the other calculations on paper, it starts on the left.
    <p>Take 738 ÷ 6. Share the 7 hundreds first: everybody gets 1 and 1 hundred is left. Together with the 3, that’s 13 tens: everybody gets 2 and 1 ten is left. With the 8, that’s 18 ones: everybody gets 3. The quotient is 123.</p>
    <p>The steps are always the same: divide, multiply, subtract and bring down the next digit. People in other countries may place the numbers differently, but they do the same steps.</p>`,
    label:'738 ÷ 6 on paper, one digit at a time. The quotient is 123 and nothing is left',
    figure:()=>longDivision(738,6)
  },
  {
    topic:'Dividing by a larger number',
    story:`With a divisor such as 17, the multiplication table doesn’t help directly. So first write down a few products of 17: 17, 34, 51, 68.
    <p>Now divide 391 by 17. 17 doesn’t fit in 3, so take 39. It fits twice, because 34 is the last product that isn’t too large. 5 is left, and with the 1 that makes 51. There, 17 fits 3 times.</p>
    <p>To check a division, go back: 23 × 17 = 391. If there was a remainder, you’d add it at the end.</p>`,
    label:'391 ÷ 17 on paper. 17 fits twice in 39 and 3 times in 51, so the quotient is 23',
    figure:largeDivisor
  },
  {
    topic:'Check yourself',
    story:`Use paper where you need it, and look at the answer afterward.` + practice([
      ['50 ÷ 8','6 remainder 2. Check: 6 × 8 = 48, and 48 + 2 = 50.'],
      ['852 ÷ 4','213.'],
      ['Is 30,517 even or odd?','Odd, because its last digit is 7.'],
      ['130 people travel in buses with 48 seats. How many buses do they need?','3. 130 ÷ 48 is 2 remainder 34, and those 34 people need a bus too.'],
      ['You divide a number by 5. Which remainders are possible?','0, 1, 2, 3 and 4. With 5 left, you could make another group.'],
      ['Divide 608 by 2.','304. The 0 is important: there are no tens to share, and 34 would be wrong.']
    ])
  }
];
