const right = 336; // where the ones stand in a column calculation
const columnNames = text(right,40,'ones','cell','var(--muted)') + text(right-60,40,'tens','cell','var(--muted)') +
  text(right-120,40,'hundreds','cell','var(--muted)');
const column = (number,y,color) => digits(right,y,number,color,60);
const sign = (y,content) => text(right-186,y,content,'digit');
const rule = y => line(right-206,y,right+34,y,'var(--ink)',3);
const answer = (i,y,digit) => text(right-i*60,y,digit,'digit','var(--up)');
const small = (i,y,digit,color='var(--write)') => text(right-i*60,y,digit,'big',color);
const crossed = (i,y) => line(right-i*60-15,y,right-i*60+15,y-24,'var(--down)',3);

function together() {
  return dots(60,110,1,5,'var(--read)',44,16) + text(148,170,5,'digit','var(--read)') + text(288,122,'+','digit') +
    dots(340,110,1,3,'var(--write)',44,16) + text(384,170,3,'digit','var(--write)') +
    reveal(1,dots(116,248,1,5,'var(--read)',44,16) + dots(336,248,1,3,'var(--write)',44,16) +
      text(270,322,'5 + 3 = 8','digit','var(--up)'));
}

function jump() {
  const {at,svg} = numberLine(0,10);
  return svg + dot(at(5),220,'var(--read)') + reveal(1,hop(at(5),at(8),210,'+ 3')) +
    reveal(2,dot(at(8),220,'var(--up)')) + text(270,330,'5 + 3 = 8','digit');
}

function makeTen() {
  const frame = Array.from({length:10},(_,i)=>box(30+i%5*50,90+Math.floor(i/5)*50,50,50)).join('');
  const inFrame = (i,color) => dot(55+i%5*50,115+Math.floor(i/5)*50,color,15);
  return text(155,64,'a full ten','flow','var(--muted)') + text(410,64,'the rest','flow','var(--muted)') + frame +
    [...Array(8).keys()].map(i=>inFrame(i,'var(--read)')).join('') +
    reveal(0,inFrame(8,'var(--write)') + inFrame(9,'var(--write)')) + reveal(2,dots(360,140,1,3,'var(--write)',50,15)) +
    text(270,262,'8 + 5','digit') + reveal(3,text(270,304,'= 8 + 2 + 3','big','var(--muted)')) +
    reveal(4,text(270,346,'= 10 + 3 = 13','big','var(--up)'));
}

function inColumns() {
  return columnNames + column(243,110) + column(125,170) + sign(170,'+') + rule(194) +
    reveal(0,answer(0,248,8) + text(450,110,'3 + 5 = 8','flow','var(--muted)')) +
    reveal(2,answer(1,248,6) + text(450,140,'4 + 2 = 6','flow','var(--muted)')) +
    reveal(4,answer(2,248,3) + text(450,170,'2 + 1 = 3','flow','var(--muted)')) +
    text(270,330,'243 + 125 = 368','big');
}

function carry() {
  return columnNames + column(278,126) + column(145,186) + sign(186,'+') + rule(210) +
    reveal(0,answer(0,264,3) + small(1,86,1) + text(454,126,'8 + 5 = 13','flow','var(--muted)')) +
    reveal(3,answer(1,264,2) + small(2,86,1) + text(454,156,'1 + 7 + 4 = 12','flow','var(--muted)')) +
    reveal(6,answer(2,264,4) + text(454,186,'1 + 2 + 1 = 4','flow','var(--muted)')) +
    text(270,336,'278 + 145 = 423','big');
}

function twoMeanings() {
  const {at,svg} = numberLine(0,10,{y:290});
  return text(270,40,'Take away: 3 of 8 are gone','flow') + dots(77,86,1,5,'var(--read)',55,16) +
    [5,6,7].map(i=>`<g opacity=".5">${dot(77+i*55,86,'var(--down)',16)}</g>` +
      line(67+i*55,98,87+i*55,74,'var(--down)',3)).join('') +
    text(270,140,'5 are left','flow','var(--up)') + line(30,166,510,166,'var(--line)') +
    text(270,200,'Difference: how far is it from 3 to 8?','flow') +
    svg + hop(at(3),at(8),280,5,'var(--up)',30) + dot(at(3),290,'var(--read)') + dot(at(8),290,'var(--read)');
}

function borrow() {
  return text(right,40,'ones','cell','var(--muted)') + text(right-60,40,'tens','cell','var(--muted)') +
    column(52,126) + column(27,186) + sign(186,'−') + rule(210) +
    reveal(0,crossed(1,126) + small(1,86,4)) + reveal(1,crossed(0,126) + small(0,86,12)) +
    reveal(3,answer(0,264,5) + text(454,126,'12 − 7 = 5','flow','var(--muted)')) +
    reveal(5,answer(1,264,2) + text(454,156,'4 − 2 = 2','flow','var(--muted)')) +
    text(270,336,'52 − 27 = 25','big');
}

function borrowZero() {
  return columnNames + column(300,126) + column(148,186) + sign(186,'−') + rule(210) +
    reveal(0,crossed(2,126) + small(2,86,2)) + reveal(1,crossed(1,126) + small(1,86,9)) +
    reveal(2,crossed(0,126) + small(0,86,10)) +
    reveal(4,answer(0,264,2) + text(454,126,'10 − 8 = 2','flow','var(--muted)')) +
    reveal(6,answer(1,264,5) + text(454,156,'9 − 4 = 5','flow','var(--muted)')) +
    reveal(8,answer(2,264,1) + text(454,186,'2 − 1 = 1','flow','var(--muted)')) +
    text(270,336,'300 − 148 = 152','big');
}

function countUp() {
  const at = x => x;
  const stop = (x,number) => dot(at(x),150,'var(--read)') + text(at(x),186,number,'flow');
  return text(270,40,'403 − 396','big') + line(50,150,490,150) + stop(90,396) + stop(270,400) + stop(420,403) +
    reveal(0,hop(90,270,140,'+ 4')) + reveal(2,hop(270,420,140,'+ 3')) +
    reveal(4,text(270,230,'4 + 3 = 7, so 403 − 396 = 7','flow','var(--up)')) + line(30,262,510,262,'var(--line)') +
    text(270,304,'Check: 396 + 7 = 403','big');
}

const slides = [
  {
    topic:'Putting together',
    story:`You have 5 apples and get 3 more. To find out how many there are now, put them together and count: 8.
    <p>This is <strong>addition</strong>, and the result is called the <strong>sum</strong>. We write 5 + 3 = 8. The sign + is read “plus”.</p>
    <p>The sign = doesn’t mean “here comes the answer”. It means that both sides are worth the same. So 8 = 5 + 3 is just as true.</p>`,
    label:'5 dots and 3 dots together are 8 dots',
    figure:together
  },
  {
    topic:'The number line',
    story:`A <strong>number line</strong> shows numbers as places on a line. Every step to the right is 1 more.
    <p>To add 3 to 5, start at 5 and go 3 steps to the right. You land on 8.</p>
    <p>You can also start at the larger number to save work. For 2 + 9, start at 9 and take 2 steps, because the sum is the same either way.</p>`,
    label:'On a number line, 3 steps to the right from 5 lead to 8',
    figure:jump
  },
  {
    topic:'Make a ten first',
    story:`Sums that pass ten are easier if you stop there on the way. For 8 + 5, take 2 from the 5 to fill the ten. 3 are left, and 10 + 3 is 13.
    <p>It works with larger numbers too. For 47 + 6, go to 50 first, which takes 3. The other 3 make 53.</p>
    <p>It helps to know by heart which pairs make ten: 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5.</p>`,
    label:'For 8 + 5, two dots fill up the ten and three are left, which makes 13',
    figure:makeTen
  },
  {
    topic:'Adding in columns',
    story:`For larger numbers, place value does the work. Write the numbers below each other, with ones under ones, tens under tens and hundreds under hundreds.
    <p>Then add each column on its own: 3 ones and 5 ones are 8 ones, 4 tens and 2 tens are 6 tens, and 2 hundreds and 1 hundred are 3 hundreds.</p>
    <p>So a sum of large numbers is just a few small sums. That is what Roman numerals couldn’t do.</p>`,
    label:'243 + 125 in columns. Each place is added on its own, and the sum is 368',
    figure:inColumns
  },
  {
    topic:'Carrying',
    story:`What if a column gives more than 9? In 278 + 145, the ones make 8 + 5 = 13. That’s 1 ten and 3 ones. Write the 3 below and take the ten along to the next column as a small 1.
    <p>This is <strong>carrying</strong>. It’s the same as before: ten ones become one ten.</p>
    <p>Start from the right, so that each carried 1 arrives before you add its column. And don’t forget to add it!</p>`,
    label:'278 + 145 in columns. The ones and the tens each carry 1 to the next column, and the sum is 423',
    figure:carry
  },
  {
    topic:'Subtraction',
    story:`<strong>Subtraction</strong> answers two kinds of questions. You have 8 cookies and eat 3: how many are left? Or: you’re 8 years old and your brother is 3: how many years are between you?
    <p>Both are 8 − 3 = 5. The result is called the <strong>difference</strong>, and the sign − is read “minus”.</p>
    <p>Subtraction undoes addition. Since 5 + 3 = 8, you know right away that 8 − 3 = 5 and 8 − 5 = 3.</p>`,
    label:'Two pictures of 8 − 3 = 5: taking 3 away from 8, and the distance from 3 to 8',
    figure:twoMeanings
  },
  {
    topic:'Borrowing',
    story:`Subtract in columns too, starting with the ones. But in 52 − 27 you can’t take 7 ones from 2 ones.
    <p>So open one of the 5 tens. Now there are 4 tens and 12 ones. It’s still 52, only grouped in another way. Then 12 − 7 = 5 and 4 − 2 = 2.</p>
    <p>This is called <strong>borrowing</strong>. It’s carrying the other way around. A common mistake is to calculate 7 − 2 instead, because that looks easier. Always take the lower digit from the upper one.</p>`,
    label:'52 − 27 in columns. One ten is opened, which leaves 4 tens and 12 ones, and the difference is 25',
    figure:borrow
  },
  {
    topic:'Borrowing past a zero',
    story:`In 300 − 148 you need ones, but there are no tens to open. So go one place further and open a hundred.
    <p>That gives 2 hundreds and 10 tens. Now open one of those tens: 9 tens are left, and you have 10 ones.</p>
    <p>Check that nothing got lost: 200 + 90 + 10 = 300. Now every column works.</p>`,
    label:'300 − 148 in columns. 300 becomes 2 hundreds, 9 tens and 10 ones, and the difference is 152',
    figure:borrowZero
  },
  {
    topic:'Count up, and check',
    story:`Columns aren’t always the quickest way. For 403 − 396, the numbers are close together. Count up from the smaller one: 4 steps to 400 and 3 more to 403. The difference is 7.
    <p>You can check every subtraction with an addition. Add the difference to the number you took away. If you get back to where you started, the result is right.</p>`,
    label:'From 396 it is 4 steps to 400 and 3 more to 403, so the difference is 7',
    figure:countUp
  },
  {
    topic:'Check yourself',
    story:`Use paper where you need it, and look at the answer afterward.` + practice([
      ['385 + 248','633. The ones and the tens both carry.'],
      ['71 − 38','33. Open a ten: 11 − 8 = 3 and 6 − 3 = 3.'],
      ['402 − 156','246. Check: 246 + 156 = 402.'],
      ['1,000 − 997','3. Counting up is much faster than borrowing here.'],
      ['A book has 320 pages and you’ve read 185. How many are left?','135, because 320 − 185 = 135.'],
      ['Somebody says that 64 − 28 = 44. What went wrong?','They calculated 8 − 4 in the ones instead of borrowing. The right answer is 36.']
    ])
  }
];
