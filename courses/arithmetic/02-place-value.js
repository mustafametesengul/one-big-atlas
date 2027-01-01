const places = ['var(--up)','var(--write)','var(--read)'];

function tenDigits() {
  return [0,1,2,3,4,5,6,7,8,9].map(i=>tile(24+i%5*100,30+Math.floor(i/5)*76,92,64,i,'var(--blue)','digit')).join('') +
    text(270,230,'One number, made of three digits','flow','var(--muted)') +
    [3,4,5].map((digit,i)=>tile(162+i*74,252,68,80,digit,'var(--up)','digit')).join('');
}

function makeTens() {
  const loose = Array.from({length:23},(_,i)=>squares(30+i%6*34,66+Math.floor(i/6)*34,1,1,22,'var(--read)')).join('');
  return text(125,40,'23 loose ones','flow') + loose + pointer([[254,170],[306,170]]) +
    text(420,40,'2 tens and 3 ones','flow') +
    reveal(0,squares(336,66,10,1,22,'var(--write)')) + reveal(1,squares(378,66,10,1,22,'var(--write)')) +
    reveal(2,[0,1,2].map(i=>squares(430,198+i*34,1,1,22,'var(--read)')).join('')) +
    reveal(3,text(357,324,2,'digit','var(--write)') + text(441,324,3,'digit','var(--read)') +
      text(357,352,'tens','flow','var(--muted)') + text(441,352,'ones','flow','var(--muted)'));
}

function makeHundred() {
  return text(135,48,'10 tens','flow') + [...Array(10).keys()].map(i=>squares(30+i*22,80,10,1,18,'var(--write)')).join('') +
    pointer([[262,170],[310,170]]) + text(420,48,'1 hundred','flow') +
    reveal(1,squares(330,80,10,10,18,'var(--up)')) + text(270,318,'10 ones = 1 ten','flow','var(--write)') +
    text(270,346,'10 tens = 1 hundred','flow','var(--up)');
}

function worth() {
  const columns = [[90,'hundreds',3],[270,'tens',4],[450,'ones',5]];
  const blocks = [[2,1,0].map(i=>squares(34+i*16,186-i*16,10,10,8,places[0])).join(''),
    [0,1,2,3].map(i=>squares(230+i*22,162,10,1,10,places[1])).join(''),
    [0,1,2,3,4].map(i=>squares(420+i%3*22,162+Math.floor(i/3)*22,1,1,14,places[2])).join('')];
  return columns.map(([x,name,digit],i)=>text(x,34,name,'flow',places[i]) + tile(x-40,50,80,72,digit,places[i],'digit') +
    reveal(i*2,blocks[i] + text(x,316,[300,40,5][i],'big',places[i]))).join('') +
    reveal(6,text(180,316,'+','big') + text(360,316,'+','big') + text(270,356,'345 = 300 + 40 + 5','flow'));
}

function zero() {
  return [['305',60],['35',214]].map(([number,y])=>
    ['hundreds','tens','ones'].map((name,i)=>{
      const digit = number.padStart(3)[i];
      return text(174+i*104,y-14,name,'flow','var(--muted)') +
        tile(130+i*104,y,88,72,digit===' ' ? '' : digit,digit==='0' ? 'var(--write)' : digit===' ' ? 'var(--line)' : places[i],'digit');
    }).join('') + text(64,y+48,number,'digit') +
    text(480,y+44,number==='305' ? 'no tens' : '','flow','var(--write)')).join('') +
    text(270,342,'Without the 0, 305 would look like 35','flow','var(--muted)');
}

function groups() {
  const group = (x,y,count,width,color) => box(x-17,y-17,width,width===92 ? 92 : 62,color) +
    Array.from({length:count},(_,i)=>dot(x+i%(width===92 ? 3 : 5)*29,y+Math.floor(i/(width===92 ? 3 : 5))*29,color,9)).join('');
  const loose = (x,y) => [0,1,2].map(i=>dot(x+i*29,y,'var(--read)',9)).join('');
  return text(140,40,'Groups of ten','flow') + group(40,80,10,150,'var(--write)') + loose(208,94) +
    text(140,168,'1 ten and 3 ones','flow','var(--muted)') + text(410,118,13,'digit','var(--up)') +
    line(30,190,510,190,'var(--line)') +
    text(140,228,'Groups of five','flow') + [0,1].map(i=>box(23+i*88,248,80,66,'var(--blue)') +
      [0,1,2,3,4].map(j=>dot(39+i*88+j%3*24,266+Math.floor(j/3)*29,'var(--blue)',9)).join('')).join('') + loose(220,280) +
    text(140,346,'2 fives and 3 ones','flow','var(--muted)') + text(410,286,23,'digit','var(--up)') +
    text(410,314,'in base five','flow','var(--muted)') + text(410,146,'in base ten','flow','var(--muted)');
}

function large() {
  return [['7','millions'],['052','thousands'],['318','ones']].map(([number,name],i)=>{
    const x = [20,142,346][i];
    const width = [100,182,174][i];
    return reveal(i*2,tile(x,110,width,92,number,places[i],'digit') + text(x+width/2,238,name,'flow',places[i]));
  }).join('') + text(131,172,',','digit') + text(335,172,',','digit') + text(270,62,'7,052,318','digit') +
    text(270,300,'seven million, fifty-two thousand,','flow','var(--muted)') +
    text(270,328,'three hundred eighteen','flow','var(--muted)');
}

function compare() {
  const row = (number,y) => [...number].map((digit,i)=>
    tile(130+i*74,y,66,74,digit,i===2 ? 'var(--write)' : i<2 ? 'var(--line)' : 'var(--line)','digit')).join('');
  return row('4718',40) + row('4781',140) + reveal(0,text(163,246,'same','flow','var(--muted)')) +
    reveal(1,text(237,246,'same','flow','var(--muted)')) + reveal(2,text(311,246,'1 &lt; 8','flow','var(--write)')) +
    reveal(4,text(270,324,'4,718 &lt; 4,781','digit','var(--up)'));
}

const slides = [
  {
    topic:'Ten signs for every number',
    story:`English needs 26 letters to write all its words. Numbers need only ten signs: 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9. Each of them is a <strong>digit</strong>.
    <p>A number is made of digits the way a word is made of letters. The number 345 has three digits, and the number 7 has one.</p>
    <p>Ten signs are enough because a digit can be worth more or less, depending on where it stands. This chapter is about how that works.</p>`,
    label:'The ten digits from 0 to 9, and the number 345 made of three of them',
    figure:tenDigits
  },
  {
    topic:'Ones and tens',
    story:`Counting one by one is slow, and it’s easy to lose your place. So make groups of ten, as with tally marks.
    <p>Here are 23 small squares. Single squares are called <strong>ones</strong>. Ten of them in a bar are 1 <strong>ten</strong>. You can make 2 bars, and 3 ones are left.</p>
    <p>That’s exactly what the number says: the 2 counts the <strong>tens</strong> and the 3 counts the ones.</p>`,
    label:'23 loose squares become 2 bars of ten and 3 single squares',
    figure:makeTens
  },
  {
    topic:'Hundreds',
    story:`What happens when there are many tens? You do the same thing again. Ten bars side by side make a sheet of 100 squares, which is 1 <strong>hundred</strong>.
    <p>It never stops: 10 hundreds make 1 thousand, and 10 thousands make 1 ten thousand. Every time you have ten of something, they become one of the next larger thing.</p>`,
    label:'Ten bars of ten squares make one sheet of a hundred squares',
    figure:makeHundred
  },
  {
    topic:'What a digit is worth',
    story:`The value of a digit depends on its place. This is called <strong>place value</strong>. In 345, the 3 stands in the place of the <strong>hundreds</strong>, so it’s worth 300. The 4 is worth 40 and the 5 is worth 5.
    <p>The same digit can have different values in one number. In 444, the first 4 is worth 400, the second is worth 40 and the last is worth only 4.</p>
    <p>The places always start from the right: ones, tens, hundreds, thousands.</p>`,
    label:'345 is 3 hundreds, 4 tens and 5 ones, so it is 300 + 40 + 5',
    figure:worth
  },
  {
    topic:'Zero holds the place',
    story:`Three hundred five has 3 hundreds and 5 ones, but no tens. If you just wrote 3 and 5, everybody would read thirty-five.
    <p>So you write a 0 in the place of the tens: 305. This is <strong>zero as a placeholder</strong>. It adds nothing, but it keeps the 3 in the right place.</p>
    <p>Zeros at the front have no such job. 035 and 35 are the same number, so we leave that zero out.</p>`,
    label:'305 has a zero in the place of the tens. Without it, the number would look like 35',
    figure:zero
  },
  {
    topic:'Why groups of ten?',
    story:`Probably because we have ten fingers. Nothing else is special about ten. How many things make one group is called the <strong>number base</strong>, and ours is <strong>base ten</strong>.
    <p>With groups of five, the same 13 dots would be 2 fives and 3 ones, and you’d write 23. The amount doesn’t change, only the way it’s written.</p>
    <p>Other bases are in use too. The Babylonians made groups of 60, which is why an hour has 60 minutes. Computers use base two, with only the digits 0 and 1.</p>`,
    label:'The same 13 dots are written as 13 in base ten and as 23 in base five',
    figure:groups
  },
  {
    topic:'Large numbers',
    story:`To read a long number, split it into groups of three digits, starting from the right. Commas mark the groups. Read each group like a small number, then say its name: <strong>million</strong>, <strong>thousand</strong>, or nothing for the last one.
    <p>A thousand thousands make a million, and a thousand millions make a <strong>billion</strong>.</p>
    <p>Many countries separate the groups with a dot or a space instead of a comma, so you may see 7.052.318 or 7 052 318.</p>`,
    label:'7,052,318 in groups: 7 millions, 52 thousands and 318',
    figure:large
  },
  {
    topic:'Which number is larger?',
    story:`If two numbers have different lengths, the one with more digits is larger. 1,000 is more than 999.
    <p>If they’re equally long, compare the digits from the left. The first place where they differ decides, because one step there is worth more than everything to the right of it.</p>
    <p>The sign <strong>&lt;</strong> means “is less than” and <strong>&gt;</strong> means “is greater than”. The open side is always next to the larger number.</p>`,
    label:'4,718 and 4,781 have the same thousands and hundreds. The tens decide: 4,718 is less than 4,781',
    figure:compare
  },
  {
    topic:'Check yourself',
    story:`Think about each question before you look at the answer.` + practice([
      ['What is the 6 worth in 4,629?','600, because it stands in the place of the hundreds.'],
      ['Write eight thousand forty with digits.','8,040. It has no hundreds and no ones, so zeros hold those places.'],
      ['You have 12 tens and 5 ones. Which number is that?','125. Ten of the tens become 1 hundred, and 2 tens are left.'],
      ['Put these in order, starting with the smallest: 990, 1,009, 909.','909, 990, 1,009.'],
      ['Use each of the digits 3, 0 and 7 once. What is the largest number you can make, and what is the smallest one with three digits?','The largest is 730. The smallest is 307, because 037 is just 37.']
    ])
  }
];
