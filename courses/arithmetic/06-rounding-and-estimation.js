function about() {
  return [['297 people','about 300 people'],['1,012 kilometers','about 1,000 kilometers'],['58 minutes','about an hour']].map(([exact,rough],i)=>{
    const y = 66+i*92;
    return tile(20,y,200,66,exact) + pointer([[228,y+33],[268,y+33]]) + tile(276,y,246,66,rough,'var(--up)');
  }).join('') + text(120,42,'exact','flow','var(--muted)') + text(399,42,'close enough','flow','var(--muted)');
}

function nearestTen() {
  const {at,svg} = numberLine(40,50,{y:210});
  return text(270,50,'Go to the closer ten','flow') + svg +
    reveal(0,hop(at(43),at(40),198,'down','var(--read)',50)) + reveal(2,hop(at(47),at(50),198,'up','var(--write)',50)) +
    dot(at(43),210,'var(--read)') + dot(at(47),210,'var(--write)') +
    text(150,310,'43 ≈ 40','big','var(--read)') + text(390,310,'47 ≈ 50','big','var(--write)');
}

function halfway() {
  return text(270,54,'The digit to the right decides','flow') +
    [0,1,2,3,4,5,6,7,8,9].map(i=>tile(17+i*51+(i>4 ? 2 : 0),80,46,64,i,i<5 ? 'var(--read)' : 'var(--write)','digit')).join('') +
    text(142,178,'round down','flow','var(--read)') + text(398,178,'round up','flow','var(--write)') +
    line(30,206,510,206,'var(--line)') +
    [['64','60','var(--read)'],['65','70','var(--write)']].map(([number,rounded,color],i)=>{
      const y = 262+i*62;
      return text(200,y,`${number[0]}<tspan style="fill:${color}">${number[1]}</tspan>`,'digit') + text(282,y,'≈','digit','var(--muted)') +
        text(364,y,rounded,'digit','var(--up)');
    }).join('');
}

function largerPlaces() {
  return [['to tens','3,470',3],['to hundreds','3,500',2],['to thousands','3,000',1]].map(([name,rounded,decides],i)=>{
    const y = 52+i*96;
    const number = [...'3472'].map((digit,j)=>j===decides ?
      `<tspan style="fill:${digit<5 ? 'var(--read)' : 'var(--write)'}">${digit}</tspan>` : digit);
    return reveal(i*2,text(92,y+44,`${number[0]},${number.slice(1).join('')}`,'digit') +
      pointer([[178,y+32],[346,y+32]]) + text(262,y+18,name,'flow','var(--muted)') + text(440,y+44,rounded,'digit','var(--up)'));
  }).join('') + text(270,352,'The colored digit decides','flow','var(--muted)');
}

function onPurpose() {
  const bus = (x,people) => box(x,86,64,40,'var(--write)') + text(x+32,111,people,'flow') +
    dot(x+15,130,'var(--muted)',6) + dot(x+49,130,'var(--muted)',6);
  return box(14,24,248,326) + box(278,24,248,326) + text(138,58,'Round up','flow','var(--write)') + text(402,58,'Round down','flow','var(--read)') +
    bus(30,48) + bus(106,48) + bus(182,34) + text(138,182,'130 people','flow') + text(138,210,'48 in each bus','flow','var(--muted)') +
    text(138,262,'2 remainder 34','flow','var(--muted)') + text(138,316,'3 buses','big','var(--up)') +
    [...Array(8).keys()].map(i=>box(300+i%4*52,80+Math.floor(i/4)*32,46,26,'var(--read)')).join('') +
    text(402,182,'50 coins','flow') + text(402,210,'6 for each ticket','flow','var(--muted)') +
    text(402,262,'8 remainder 2','flow','var(--muted)') + text(402,316,'8 tickets','big','var(--up)');
}

function shopping() {
  return text(300,44,'price','flow','var(--muted)') + text(440,44,'rounded','flow','var(--muted)') +
    [['Shoes',42,40],['Shirt',19,20],['Cap',28,30]].map(([thing,price,rounded],i)=>{
      const y = 62+i*64;
      return box(40,y,460,54) + text(120,y+32,thing,'flow') + text(300,y+36,price,'big') +
        reveal(i,text(440,y+36,rounded,'big','var(--write)'));
    }).join('') + line(250,266,500,266,'var(--ink)',3) + text(120,306,'Together','flow') +
    reveal(4,text(440,308,90,'digit','var(--up)')) + reveal(6,text(300,308,89,'digit'));
}

function catchMistake() {
  return tile(150,26,240,60,'38 × 52','var(--line)','big') + text(150,128,'the calculator says','flow','var(--muted)') +
    text(405,128,'your estimate says','flow','var(--muted)') + tile(40,144,220,70,'19,760','var(--down)','digit') +
    reveal(0,tile(295,144,220,70,'2,000','var(--up)','digit') + text(405,246,'40 × 50','flow','var(--muted)')) +
    reveal(2,text(150,246,'ten times too large','flow','var(--down)')) +
    reveal(4,text(270,324,'38 × 52 = 1,976','big'));
}

function crowd() {
  const place = (i,j) => [(i*37+j*53+i*j*11)%17,(i*29+j*41+i*i*7)%13];
  return Array.from({length:20},(_,i)=>{
    const x = 20+i%5*100;
    const y = 20+Math.floor(i/5)*62;
    const counted = i===7;
    return `<rect x="${x}" y="${y}" width="100" height="62" fill="${counted ? tint('var(--up)') : '#171f30'}" stroke="var(--line)" stroke-width="1.5"/>` +
      Array.from({length:10+(i*7+3)%5},(_,j)=>{
        const [dx,dy] = place(i+1,j+1);
        return `<circle cx="${x+8+j%5*19+dx*.5}" cy="${y+10+Math.floor(j/5)*18+dy/2}" r="5" fill="${counted ? 'var(--up)' : 'var(--muted)'}"/>`;
      }).join('');
  }).join('') + `<rect x="220" y="82" width="100" height="62" fill="none" stroke="var(--up)" stroke-width="4"/>` +
    text(270,304,'12 people in one square, 20 squares','flow','var(--muted)') + text(270,346,'20 × 12 = 240','digit','var(--up)');
}

const slides = [
  {
    topic:'Close enough',
    story:`At a concert, a counter at the door shows 297 people. If a friend asks, you say “about 300”. That’s not exact, but it tells your friend everything they want to know, and it’s easier to remember.
    <p><strong>Rounding</strong> replaces a number with a simpler one that’s close to it. The sign <strong>≈</strong> means “is about the same as”: 297 ≈ 300.</p>
    <p>An <strong>estimate</strong> is an answer that you find quickly and that’s close enough for your question. Rounding is the best tool for making one.</p>`,
    label:'297 people are about 300, 1,012 kilometers are about 1,000 and 58 minutes are about an hour',
    figure:about
  },
  {
    topic:'The nearest ten',
    story:`To round to the nearest ten, look at where the number stands between two tens. 43 lies between 40 and 50, and it’s closer to 40. So 43 ≈ 40.
    <p>47 is closer to 50, so 47 ≈ 50.</p>
    <p>Going to the smaller number is called <strong>rounding down</strong>, and going to the larger one is called <strong>rounding up</strong>.</p>`,
    label:'On the number line, 43 is closer to 40 and 47 is closer to 50',
    figure:nearestTen
  },
  {
    topic:'Right in the middle',
    story:`45 is exactly as far from 40 as from 50. Neither is closer, so people had to agree on a rule: <strong>from the middle, round up</strong>. 45 ≈ 50.
    <p>Now you don’t need the number line anymore. Look at the digit to the right of the place that you round to. If it’s 0, 1, 2, 3 or 4, round down. If it’s 5, 6, 7, 8 or 9, round up.</p>
    <p>Some computer programs use another rule for the middle, so don’t be surprised if a result is a little different.</p>`,
    label:'The digits 0 to 4 round down and 5 to 9 round up. 64 is about 60 and 65 is about 70',
    figure:halfway
  },
  {
    topic:'Hundreds and thousands',
    story:`It works for every place. Choose the place, look at the digit to its right, and fill the rest with zeros. 3,472 is about 3,470, about 3,500 or about 3,000, depending on how exact you want to be.
    <p>Always start from the original number. If you round 3,472 to 3,500 first and then round that to thousands, you get 4,000. But 3,472 is closer to 3,000.</p>`,
    label:'3,472 rounded to tens is 3,470, to hundreds 3,500 and to thousands 3,000',
    figure:largerPlaces
  },
  {
    topic:'When the nearest is wrong',
    story:`Sometimes the question decides, and not the digit. 130 people need buses with 48 seats each. Two buses are full and 34 people are left. Round up, even if only one person was left: 3 buses.
    <p>With 50 coins you want to buy tickets for 6 coins each. After 8 tickets, 2 coins are left, and nobody sells you part of a ticket. Round down: 8 tickets.</p>
    <p>So before you round, ask what happens to the part that’s left.</p>`,
    label:'130 people need 3 buses with 48 seats, so round up. 50 coins buy 8 tickets for 6 coins, so round down',
    figure:onPurpose
  },
  {
    topic:'Estimating a sum',
    story:`You want to buy shoes for 42, a shirt for 19 and a cap for 28. You have 100. Is that enough?
    <p>Round each price first, then add: 40 + 20 + 30 = 90. So it’s enough, and you didn’t need paper to find out.</p>
    <p>The exact sum is 89. The estimate is so close because some prices went up and others went down. If you round everything in the same direction, you’ll be further off.</p>`,
    label:'42, 19 and 28 are rounded to 40, 20 and 30. The estimate is 90 and the exact sum is 89',
    figure:shopping
  },
  {
    topic:'Catching mistakes',
    story:`You type 38 × 52 into a calculator and it shows 19,760. Can that be right?
    <p>Estimate it: 38 is about 40 and 52 is about 50, and 40 × 50 = 2,000. So the result should be close to 2,000. 19,760 is about ten times as much, so you must have pressed a key too often. The right answer is 1,976.</p>
    <p>A calculator never notices a typing mistake. This is why an estimate is worth a few seconds, even if you have a machine.</p>`,
    label:'The calculator shows 19,760 for 38 × 52, but the estimate 40 × 50 is 2,000',
    figure:catchMistake
  },
  {
    topic:'Counting a crowd',
    story:`How do you count people in a photo of a full square? You count a small part and multiply.
    <p>Draw a grid over the photo and count one square that looks typical. Here it has 12 people. There are 20 squares, so there are about 20 × 12 = 240 people.</p>
    <p>News reporters count crowds this way, and biologists do the same with birds. The result isn’t exact, but it’s much better than a guess.</p>`,
    label:'A crowd under a grid of 20 squares. One square has 12 people, so there are about 240',
    figure:crowd
  },
  {
    topic:'Check yourself',
    story:`Try these in your head first, and look at the answer afterward.` + practice([
      ['Round 68 to the nearest ten, and 1,249 to the nearest hundred.','70 and 1,200. In 1,249, the 4 decides, so the 9 doesn’t matter.'],
      ['Round 95 to the nearest ten.','100. The 5 rounds the 9 tens up to 10 tens.'],
      ['Estimate 398 + 203.','About 600, because 400 + 200 = 600. The exact sum is 601.'],
      ['Estimate 61 × 29.','About 1,800, because 60 × 30 = 1,800. The exact product is 1,769.'],
      ['5 people fit in a car. How many cars do 23 people need?','5. Four cars take 20 people, and the other 3 need a car too.'],
      ['A sign says that a town has 8,000 people. Could it really be 7,612?','Yes, if the number on the sign is rounded to the nearest thousand.']
    ])
  }
];
