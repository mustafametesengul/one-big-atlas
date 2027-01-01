function everyday() {
  return [['In a shop','Is 20 enough?'],['In the kitchen','Food for twice as many'],
    ['On a trip','When do I have to leave?'],['In a game','How far ahead am I?']].map(([place,question],i)=>
    card(20+i%2*260,40+Math.floor(i/2)*160,240,134,place,question,['var(--up)','var(--write)','var(--read)','var(--blue)'][i])).join('');
}

function pebbles() {
  const sheep = (x,here) => `<g transform="translate(${x} 110)" opacity="${here ? 1 : .35}">
    ${line(-11,16,-11,34,'var(--ink)',4)}${line(11,16,11,34,'var(--ink)',4)}
    <rect x="-26" y="-18" width="50" height="38" rx="19" fill="var(--ink)" ${here ? '' : 'stroke-dasharray="5 4" stroke="var(--down)" stroke-width="2"'}/>
    <circle cx="27" cy="-10" r="11" fill="#53617a"/></g>`;
  return text(270,42,'Sheep that came back','flow') +
    [0,1,2,3,4].map(i=>{
      const x = 78+i*96;
      const here = i<4;
      return sheep(x,here) + reveal(i,(here ? line(x,160,x,232,'var(--line)',3) : '') +
        dot(x,258,here ? 'var(--up)' : 'var(--down)',16));
    }).join('') +
    text(270,316,'One pebble for each sheep that left','flow') +
    reveal(5,text(270,350,'One pebble is left, so one sheep is missing','flow','var(--down)'));
}

function tally() {
  const stroke = (x,i) => line(x+i*18,110,x+i*18,190,'var(--write)',5);
  const bundle = x => [0,1,2,3].map(i=>stroke(x,i)).join('') + line(x-14,178,x+68,122,'var(--write)',5);
  return reveal(0,bundle(70) + text(97,236,5,'digit')) + reveal(2,bundle(220) + text(247,236,5,'digit')) +
    reveal(4,[0,1,2].map(i=>stroke(380,i)).join('') + text(398,236,3,'digit')) +
    reveal(6,text(270,316,'5 + 5 + 3 = 13','big','var(--up)'));
}

function roman() {
  return [['I',1],['V',5],['X',10],['L',50],['C',100],['D',500],['M','1,000']].map(([letter,value],i)=>{
    const x = 16+i*73;
    return tile(x,36,68,64,letter,'var(--blue)','digit') + text(x+34,130,value,'flow');
  }).join('') +
    [['XVI','10 + 5 + 1','16'],['XIV','10 + 4','14'],['XC','100 − 10','90']].map(([number,sum,value],i)=>
      reveal(i*2,box(40,160+i*68,460,56) + text(110,196+i*68,number,'big','var(--blue)') +
        text(270,194+i*68,sum,'flow','var(--muted)') + text(430,196+i*68,value,'big','var(--up)'))).join('');
}

function longer() {
  return [['LXXXVIII','88'],['C','100']].map(([number,value],i)=>
    box(40,50+i*130,460,104) + text(190,110+i*130,number,'digit','var(--blue)') +
    text(430,110+i*130,value,'digit','var(--up)')).join('') +
    text(270,336,'The longer number is the smaller one','flow','var(--muted)');
}

function journey() {
  return [['20,000 years ago','Notches on a bone in Africa'],['4,000 years ago','Babylon counts in groups of 60'],
    ['1,400 years ago','India calculates with zero'],['1,200 years ago','Baghdad writes a book about it'],
    ['800 years ago','Merchants in Italy start using it']].map(([when,what],i)=>{
    const y = 46+i*70;
    return reveal(i,(i ? line(36,y-58,36,y-12,'var(--line)',3) : '') + dot(36,y,i===2 ? 'var(--up)' : 'var(--blue)',9) +
      box(62,y-28,462,56) + text(146,y+5,when,'cell','var(--muted)') + text(374,y+5,what,'cell'));
  }).join('');
}

function wholeNumbers() {
  const at = i => 30+i*66;
  const brace = (from,to,y,label,color) =>
    `<path d="M${from} ${y-12}V${y}H${to}V${y-12}" fill="none" stroke="${color}" stroke-width="2.5"/>` + text((from+to)/2,y+26,label,'flow',color);
  return [0,1,2,3,4,5,6].map(i=>tile(at(i),100,56,64,i,i ? 'var(--read)' : 'var(--write)','digit')).join('') +
    text(506,140,'…','digit','var(--muted)') +
    brace(96,520,194,'natural numbers','var(--read)') + brace(30,520,262,'whole numbers','var(--ink)');
}

const slides = [
  {
    topic:'Welcome',
    story:`Arithmetic is the skill of working with numbers: adding, taking away, multiplying and dividing. All of mathematics after it, and everything that computers do, builds on these few steps.
    <p>You only need to be able to count. If you learned all this long ago and forgot some of it, this is a good place to come back to.</p>
    <p>The course has 12 short chapters. Each one ends with a few questions, so you can check what you learned. Keep a pencil and some paper next to you.</p>`,
    label:'The 12 chapters of this course. You are starting chapter 1, From counting to calculating',
    figure:()=>chapterList('Arithmetic',1)
  },
  {
    topic:'Why it’s useful',
    story:`You calculate more often than you think. Is there enough money in your pocket? How much rice do six people need if the recipe is for three? If the train leaves at 9, when do you have to go?
    <p>A phone can do the calculation for you. But it can’t tell you <strong>which</strong> calculation to do, and it won’t notice that you pressed a wrong key. Someone who knows arithmetic notices.</p>`,
    label:'Four places where people calculate: in a shop, in the kitchen, on a trip and in a game',
    figure:everyday
  },
  {
    topic:'Counting without numbers',
    story:`People could keep count before they had words for numbers. Think of a shepherd who puts one pebble in a bag for every sheep that leaves in the morning. In the evening, one pebble comes out for every sheep that returns.
    <p>If a pebble is left in the bag, a sheep is missing. The shepherd knows this without knowing how many sheep there are.</p>
    <p>The Latin word for a small pebble is <em>calculus</em>. That’s where the word <strong>calculate</strong> comes from. It’s also the name of a later part of mathematics, which has nothing to do with pebbles anymore.</p>`,
    label:'Four sheep came back and each has a pebble. A fifth pebble has no sheep, so one sheep is missing',
    figure:pebbles
  },
  {
    topic:'Tally marks',
    story:`Pebbles are heavy, so people made marks instead: one stroke for each thing. A bone found in Ishango, in central Africa, has rows of notches that are about 20,000 years old. Many researchers think that somebody was counting, but nobody knows what.
    <p>A long row of strokes is hard to read. The trick is to <strong>make groups</strong>. In tally marks, the fifth stroke crosses the other four. Now you can count by fives.</p>
    <p>Making groups is the most important idea in this course. It comes back in almost every chapter.</p>`,
    label:'Tally marks for 13: two groups of five and three more strokes',
    figure:tally
  },
  {
    topic:'Roman numerals',
    story:`The next step was a sign for each group. A <strong>numeral</strong> is a way to write a number. The Romans used letters for theirs, and you still see <strong>Roman numerals</strong> on clocks, in books and in the names of kings.
    <p>Read them from left to right and add the values. But if a smaller value stands before a larger one, take it away: XVI is 16, and XIV is 14, because IV means “one less than five”.</p>`,
    label:'The seven Roman letters and their values. XVI is 16, XIV is 14 and XC is 90',
    figure:roman
  },
  {
    topic:'The trouble with letters',
    story:`Roman numerals are fine for writing a number down, but hard to calculate with. The length of a number tells you nothing about its size: LXXXVIII is 88, and the single letter C is more than that.
    <p>Try to add XXVIII and XIV without changing them into the numbers you know. It isn’t easy, and multiplying is worse. So the Romans calculated with pebbles on a board, and used letters only to write down the result.</p>
    <p>What was missing is a way to write numbers that also helps you calculate.</p>`,
    label:'LXXXVIII is 88 and C is 100. The longer number is the smaller one',
    figure:longer
  },
  {
    topic:'Ten signs from India',
    story:`The numerals that most of the world uses now come from India. With only ten signs, 0 to 9, they can write any number. What a sign is worth depends on its <strong>place</strong>, and a sign for “nothing here” keeps the places apart. In the year 628, Brahmagupta wrote down rules for calculating with zero.
    <p>Around 825, al-Khwarizmi explained these numerals in a book in Baghdad. The word <em>algorithm</em> comes from his name. In 1202 Fibonacci, who had learned them in North Africa, showed merchants in Italy how useful they were.</p>
    <p>Because of this journey, they are called <strong>Hindu-Arabic numerals</strong>.</p>`,
    label:'From notches on a bone, to Babylon, India and Baghdad, and then to Italy',
    figure:journey
  },
  {
    topic:'Whole numbers',
    story:`The numbers that you count with, 1, 2, 3 and so on, are called <strong>natural numbers</strong>, or counting numbers. Together with 0 they are the <strong>whole numbers</strong>.
    <p>There is no largest one. Whatever number somebody says, you can add 1 to it.</p>
    <p>Not everybody agrees about zero. Some books call 0 a natural number too. Both ways are fine, as long as it’s clear which one is meant. In this course, the natural numbers start at 1.</p>`,
    label:'The natural numbers start at 1. The whole numbers start at 0. Both go on forever',
    figure:wholeNumbers
  },
  {
    topic:'Check yourself',
    story:`Think about each question before you look at the answer.` + practice([
      ['You write 23 as tally marks. How many groups of five do you draw, and how many strokes are left?','4 groups, which make 20, and 3 more strokes.'],
      ['Which number is XXVII?','27, because 10 + 10 + 5 + 1 + 1 = 27.'],
      ['Which number is XLII?','42. XL is 40, because 10 is taken away from 50. Then add 2.'],
      ['What is the smallest whole number, and what is the smallest natural number?','The smallest whole number is 0. In this course, the smallest natural number is 1.'],
      ['Why can’t there be a largest whole number?','If there was one, you could add 1 to it and get a larger one.']
    ])
  }
];
