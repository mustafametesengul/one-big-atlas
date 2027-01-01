function bags() {
  return [0,1,2,3].map(i=>{
    const x = 16+i*130;
    return reveal(i,box(x,70,118,130,'var(--write)') + dots(x+31,108,2,3,'var(--read)',28,11) +
      text(x+59,186,6,'big'));
  }).join('') + text(270,262,'6 + 6 + 6 + 6 = 24','big','var(--muted)') + text(270,318,'4 × 6 = 24','digit','var(--up)');
}

function arrays() {
  return text(140,40,'4 rows of 6','flow') + dots(52,80,4,6,'var(--read)',35,13) + text(140,318,'4 × 6 = 24','big') +
    text(270,140,'=','digit','var(--muted)') +
    text(412,40,'6 rows of 4','flow') + dots(360,80,6,4,'var(--write)',35,13) + text(412,318,'6 × 4 = 24','big');
}

function table() {
  const size = 31;
  const left = 62;
  const width = 45;
  const at = (row,column) => [left+(column-1)*width,38+(row-1)*size];
  const cell = (row,column,color) => {
    const [x,y] = at(row,column);
    return tile(x,y,width-3,size-3,row*column,color,'flow');
  };
  const all = [];
  for (let row=1; row<=10; row++) for (let column=1; column<=10; column++) {
    all.push(cell(row,column,row===7 && column===8 ? 'var(--up)' : row===column ? 'var(--blue)' : undefined));
  }
  return Array.from({length:10},(_,i)=>text(left+i*width+21,26,i+1,'flow',i===7 ? 'var(--up)' : 'var(--muted)') +
    text(38,38+i*size+19,i+1,'flow',i===6 ? 'var(--up)' : 'var(--muted)')).join('') + all.join('');
}

function nines() {
  return text(160,38,'10 rows of 7','flow') + dots(70,66,9,7,'var(--read)',30,11) +
    `<g opacity=".45">${dots(70,336,1,7,'var(--down)',30,11)}</g>` + reveal(1,line(52,336,268,336,'var(--down)',4)) +
    text(400,120,'10 × 7 = 70','big') + reveal(1,text(400,176,'70 − 7 = 63','big','var(--down)')) +
    reveal(3,text(400,250,'9 × 7 = 63','big','var(--up)'));
}

function timesTen() {
  const names = ['hundreds','tens','ones'];
  const x = i => 160+i*110;
  return names.map((name,i)=>text(x(i),44,name,'flow','var(--muted)')).join('') +
    tile(x(1)-44,64,88,72,3,'var(--write)','digit') + tile(x(2)-44,64,88,72,7,'var(--read)','digit') +
    tile(x(0)-44,64,88,72,'') + text(58,112,37,'digit') +
    reveal(0,pointer([[x(1),140],[x(0),214]],'var(--write)') + pointer([[x(2),140],[x(1),214]],'var(--read)') + text(436,186,'× 10','big')) +
    reveal(1,tile(x(0)-44,220,88,72,3,'var(--write)','digit') + tile(x(1)-44,220,88,72,7,'var(--read)','digit') +
      tile(x(2)-44,220,88,72,0,'var(--line)','digit') + text(58,268,370,'digit','var(--up)')) +
    text(270,344,'Every digit moves one place to the left','flow','var(--muted)');
}

function split() {
  const size = 27;
  return text(215,44,10,'big','var(--read)') + text(404,44,4,'big','var(--write)') + text(56,154,6,'big') +
    squares(80,64,6,10,size,'var(--read)') + squares(350,64,6,4,size,'var(--write)') +
    reveal(0,text(215,264,'6 × 10 = 60','flow','var(--read)')) + reveal(2,text(404,264,'6 × 4 = 24','flow','var(--write)')) +
    reveal(4,text(270,330,'60 + 24 = 84','digit','var(--up)'));
}

function longWay() {
  const at = 250;
  const row = (number,y,color) => digits(at,y,number,color,46);
  return row(34,62) + row(26,110) + text(at-138,110,'×','digit') + line(90,128,284,128,'var(--ink)',3) +
    reveal(0,row(204,176,'var(--read)') + text(412,174,'34 × 6 = 204','flow','var(--read)')) +
    reveal(3,row(680,224,'var(--write)') + text(412,222,'34 × 20 = 680','flow','var(--write)')) +
    text(at-138,224,'+','digit') + line(90,242,284,242,'var(--ink)',3) +
    reveal(6,row(884,292,'var(--up)') + text(412,290,'204 + 680 = 884','flow','var(--up)')) +
    text(270,346,'34 × 26 = 884','big');
}

function pairs() {
  const x = i => 45+i*50;
  return [...Array(10).keys()].map(i=>tile(x(i)-21,190,42,50,i+1,'var(--blue)','big')).join('') +
    [0,1,2,3,4].map(i=>reveal(4-i,`<path d="M${x(i)} 184V${60+i*24}H${x(9-i)}V184" fill="none" stroke="var(--write)" stroke-width="2.5"/>`)).join('') +
    text(270,36,'Every pair makes 11','flow','var(--write)') + reveal(6,text(270,298,'5 pairs of 11','flow','var(--muted)') +
      text(270,340,'5 × 11 = 55','digit','var(--up)'));
}

const slides = [
  {
    topic:'Equal groups',
    story:`There are 4 bags with 6 apples each. You could add 6 + 6 + 6 + 6, but there’s a shorter way to say it: 4 times 6. We write 4 × 6 = 24.
    <p>This is <strong>multiplication</strong>, and the result is called the <strong>product</strong>. Here, the word has nothing to do with the products in a shop.</p>
    <p>It only works if every group has the same size. For 6 + 5 + 8 you still have to add.</p>`,
    label:'4 bags with 6 apples each are 24 apples',
    figure:bags
  },
  {
    topic:'Rows and columns',
    story:`Put the apples in 4 rows of 6. Dots in equal rows are called an <strong>array</strong>. (Programming has arrays too, but there it means a list of values in the computer’s memory.)
    <p>Now turn the picture on its side. You get 6 rows of 4. Nothing was added or removed, so 4 × 6 and 6 × 4 are the same.</p>
    <p>This is good news, because you have to learn only about half of the products.</p>`,
    label:'4 rows of 6 dots and 6 rows of 4 dots are both 24 dots',
    figure:arrays
  },
  {
    topic:'The multiplication table',
    story:`The <strong>multiplication table</strong>, or times table, has all products up to 10 × 10. To find 7 × 8, go to row 7 and column 8: 56.
    <p>It’s worth knowing these by heart, because every larger multiplication uses them. Learn a few at a time and repeat them often.</p>
    <p>Look for patterns. The purple line has the products of a number with itself. Everything above it appears again below it.</p>`,
    label:'The multiplication table up to 10 times 10, with 7 × 8 = 56 marked',
    figure:table
  },
  {
    topic:'Tricks for the table',
    story:`If you forget a product, build it from one that you know.
    <p><strong>9 times</strong> a number is 10 times the number, minus the number: 9 × 7 is 70 − 7 = 63. <strong>4 times</strong> is double and double again: 4 × 7 is 14, then 28. <strong>6 times</strong> is 5 times and one more group: 6 × 7 is 35 + 7 = 42.</p>
    <p>Two rules are even shorter. 1 times a number is the number itself. 0 times a number is 0, because no groups means nothing to count.</p>`,
    label:'9 rows of 7 are 10 rows of 7 without one row: 70 − 7 = 63',
    figure:nines
  },
  {
    topic:'Times ten',
    story:`When you multiply by 10, every one becomes a ten and every ten becomes a hundred. So all digits move one place to the left, and a 0 holds the place that’s now empty: 37 × 10 = 370.
    <p>Multiplying by 100 moves them two places: 37 × 100 = 3,700.</p>
    <p>That makes products like 30 × 40 easy. Calculate 3 × 4 = 12, then multiply by 10 twice: 1,200.</p>`,
    label:'In 37 × 10 = 370, the 3 moves from the tens to the hundreds and the 7 from the ones to the tens',
    figure:timesTen
  },
  {
    topic:'Split the number',
    story:`The table ends at 10, but you can split larger numbers. 6 × 14 is 6 rows of 14. Cut each row into 10 and 4.
    <p>The left part is 6 × 10 = 60 and the right part is 6 × 4 = 24. Together that’s 84.</p>
    <p>With a little practice you can do this in your head, and you’ll be faster than someone who has to unlock a phone first.</p>`,
    label:'6 rows of 14 squares are split into 6 × 10 = 60 and 6 × 4 = 24, together 84',
    figure:split
  },
  {
    topic:'Long multiplication',
    story:`<strong>Long multiplication</strong> does the same on paper. To calculate 34 × 26, split the 26 into 6 and 20.
    <p>First line: 34 × 6 = 204. Second line: 34 × 20 = 680. To get it, write a 0 in the ones and then calculate 34 × 2. Finally, add the two lines.</p>
    <p>The 0 in the second line is the part that people forget. Without it, you’d multiply by 2 and not by 20.</p>`,
    label:'34 × 26 on paper: 204 and 680 are added, which makes 884',
    figure:longWay
  },
  {
    topic:'From 1 to 100',
    story:`This course asked what you get if you add every whole number from 1 to 100. Try it with 1 to 10 first. Pair the first number with the last one, the second with the second to last, and so on. Every pair makes 11, and there are 5 pairs: 55.
    <p>From 1 to 100 it’s the same. Every pair makes 101, and there are 50 pairs: 50 × 101 = 5,050.</p>
    <p>People say that the mathematician Gauss found this as a schoolboy, when his teacher wanted to keep the class busy for a while.</p>`,
    label:'The numbers from 1 to 10 in 5 pairs. Every pair makes 11, so the sum is 55',
    figure:pairs
  },
  {
    topic:'Check yourself',
    story:`Use paper where you need it, and look at the answer afterward.` + practice([
      ['9 × 8','72, because 80 − 8 = 72.'],
      ['6 × 17','102. 6 × 10 = 60 and 6 × 7 = 42, and 60 + 42 = 102.'],
      ['50 × 70','3,500. 5 × 7 = 35, then multiply by 10 twice.'],
      ['45 × 32','1,440. 45 × 2 = 90 and 45 × 30 = 1,350, and 90 + 1,350 = 1,440.'],
      ['A theater has 24 rows with 18 seats each. How many people can sit there?','432, because 24 × 18 = 432.'],
      ['What is the sum of all whole numbers from 1 to 20?','210. There are 10 pairs of 21.']
    ])
  }
];
