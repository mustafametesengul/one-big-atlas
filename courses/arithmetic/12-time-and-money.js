function timeUnits() {
  return [['60 seconds','1 minute'],['60 minutes','1 hour'],['24 hours','1 day'],['7 days','1 week']].map(([many,one],i)=>{
    const y = 24+i*84;
    const color = i<2 ? 'var(--write)' : 'var(--read)';
    return reveal(i,tile(40,y,200,64,many,color) + text(270,y+42,'=','digit','var(--muted)') + tile(300,y,200,64,one));
  }).join('');
}

function clockFace() {
  const [x,y,radius] = [165,187,150];
  const point = (turn,length) => [x+Math.sin(turn*2*Math.PI)*length,y-Math.cos(turn*2*Math.PI)*length];
  const hand = (turn,length,color,width) => line(x,y,...point(turn,length),color,width);
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="#171f30" stroke="var(--ink)" stroke-width="3"/>` +
    Array.from({length:60},(_,i)=>line(...point(i/60,radius-(i%5 ? 7 : 13)),...point(i/60,radius-2),'var(--muted)',i%5 ? 1 : 3)).join('') +
    Array.from({length:12},(_,i)=>{ const [a,b] = point((i+1)/12,radius-31); return text(a,b+8,i+1,'big'); }).join('') +
    hand((4+40/60)/12,66,'var(--write)',9) + hand(40/60,104,'var(--read)',5) + dot(x,y,'var(--ink)',6) +
    text(430,100,'short hand','flow','var(--write)') + text(430,126,'past the 4','flow','var(--muted)') +
    text(430,176,'long hand','flow','var(--read)') + text(430,202,'8 × 5 = 40','flow','var(--muted)') + text(430,272,'4:40','digit','var(--up)');
}

function fullDay() {
  return text(150,38,'24-hour time','flow','var(--muted)') + text(390,38,'12-hour time','flow','var(--muted)') +
    [['0:00','12:00 a.m.','midnight'],['9:00','9:00 a.m.',''],['12:00','12:00 p.m.','noon'],['15:30','3:30 p.m.','15 − 12 = 3'],['21:00','9:00 p.m.','21 − 12 = 9']].map(([full,half,note],i)=>{
      const y = 54+i*62;
      const color = i<2 ? 'var(--read)' : 'var(--write)';
      return box(40,y,460,52,color) + text(112,y+34,full,'big',color) + text(246,y+32,note,'flow','var(--muted)') + text(412,y+34,half,'big');
    }).join('');
}

function duration() {
  const stop = (x,time) => dot(x,190,'var(--read)') + text(x,228,time,'flow');
  return line(40,190,500,190) + stop(70,'9:45') + stop(170,'10:00') + stop(390,'12:00') + stop(470,'12:10') +
    reveal(0,hop(70,170,180,'15 min')) + reveal(2,hop(170,390,180,'2 h','var(--write)',70)) + reveal(4,hop(390,470,180,'10 min')) +
    reveal(6,text(270,310,'2 h 25 min','digit','var(--up)'));
}

function addTime() {
  const row = (y,hours,minutes,color) => text(190,y,`${hours} h`,'digit',color) + text(350,y,`${minutes} min`,'digit',color);
  return row(66,2,45) + text(80,118,'+','digit') + row(118,1,30) + line(60,138,440,138,'var(--ink)',3) +
    reveal(1,row(188,3,75,'var(--write)')) + reveal(3,text(270,240,'75 min = 1 h 15 min','flow','var(--muted)')) +
    reveal(5,line(60,262,440,262,'var(--ink)',3) + row(316,4,15,'var(--up)'));
}

function knuckles() {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const days = [31,28,31,30,31,30,31,31,30,31,30,31];
  const points = months.map((_,i)=>[36+i*42.5,days[i]===31 ? 130 : 220]);
  return text(270,46,'up: 31 days','flow','var(--write)') +
    `<path d="M${points.map(point=>point.join(' ')).join('L')}" fill="none" stroke="var(--line)" stroke-width="4"/>` +
    months.map((month,i)=>{
      const [x,y] = points[i];
      const color = days[i]===31 ? 'var(--write)' : i===1 ? 'var(--up)' : 'var(--read)';
      return dot(x,y,color,17) + text(x,y+5,i+1,'flow') + text(x,y+(days[i]===31 ? -28 : 40),month,'flow',color);
    }).join('') + text(270,306,'down: 30 days','flow','var(--read)') + text(270,336,'February: 28 or 29 days','flow','var(--up)');
}

function leapYears() {
  return [['2027','4 doesn’t divide it','no'],['2028','4 divides it','yes'],['2100','100 divides it, 400 doesn’t','no'],['2000','400 divides it','yes']].map(([year,reason,leap],i)=>{
    const y = 26+i*82;
    const color = leap==='yes' ? 'var(--up)' : 'var(--down)';
    return reveal(i,box(20,y,500,68,color) + text(72,y+43,year,'big') + text(270,y+40,reason,'flow','var(--muted)') + text(474,y+43,leap,'big',color));
  }).join('');
}

function coinsFor87() {
  let sum = 0;
  return text(270,50,'87 cents','digit') + [50,20,10,5,2].map((coin,i)=>{
    const x = [66,172,270,362,446][i];
    const radius = [46,42,36,32,28][i];
    sum += coin;
    return reveal(i,`<circle cx="${x+10}" cy="160" r="${radius}" fill="${tint('var(--write)')}" stroke="var(--write)" stroke-width="3"/>` +
      text(x+10,168,coin,'big') + text(x+10,246,sum,'big','var(--up)'));
  }).join('') + text(270,282,'the sum so far','flow','var(--muted)') + text(270,340,'50 + 20 + 10 + 5 + 2 = 87','big');
}

function change() {
  const stop = (x,first,second='') => dot(x,160,'var(--read)') + text(x,198,first,'flow') + text(x,222,second,'flow');
  return text(270,46,'Count up from the price','flow','var(--muted)') + line(40,160,500,160) +
    stop(90,'13 dollars','60 cents') + stop(250,'14 dollars') + stop(450,'20 dollars') +
    reveal(0,hop(90,250,150,'40 cents')) + reveal(2,hop(250,450,150,'6 dollars')) +
    reveal(4,text(270,290,'Your change is','flow','var(--muted)') + text(270,326,'6 dollars 40 cents','big','var(--up)'));
}

const slides = [
  {
    topic:'Time doesn’t count in tens',
    story:`Most units today go in steps of ten. Time doesn’t. An hour has 60 minutes and a minute has 60 seconds, because astronomers long ago used the base 60 of the Babylonians.
    <p>60 is a handy number. You can divide it by 2, 3, 4, 5, 6, 10, 12, 15, 20 and 30 with no remainder. That’s why a quarter of an hour and a third of an hour are whole numbers of minutes.</p>
    <p>But it means that you have to be careful. An hour and a half is 90 minutes, not 150.</p>`,
    label:'60 seconds are 1 minute, 60 minutes are 1 hour, 24 hours are 1 day and 7 days are 1 week',
    figure:timeUnits
  },
  {
    topic:'Reading a clock',
    story:`A <strong>clock</strong> has two hands. The short one shows the hour, and it takes 12 hours to go around. The long one shows the minutes, and it takes only 1 hour.
    <p>For the long hand, each large number stands for 5 minutes. Here it points to the 8, and that’s 8 × 5 = 40 minutes.</p>
    <p>The short hand moves slowly from one number to the next. Here it’s on its way from the 4 to the 5. The hour is always the number that it has already passed, so the time is 4:40.</p>`,
    label:'A clock that shows 4:40. The short hand is between the 4 and the 5, and the long hand points to the 8',
    figure:clockFace
  },
  {
    topic:'24-hour time',
    story:`The short hand goes around twice a day, so 3:30 on a clock can be at night or in the afternoon. English speakers add <em>a.m.</em> before noon and <em>p.m.</em> after it.
    <p><strong>24-hour time</strong> avoids the problem. It simply counts on after 12. For the afternoon and evening, add 12 to the hour: 3:30 p.m. is 15:30. To go back, subtract 12.</p>
    <p>The hour around 12 is the tricky one. Noon is 12:00 p.m., and midnight is 12:00 a.m., which is 0:00 in 24-hour time.</p>`,
    label:'Five times of the day in 24-hour time and in 12-hour time',
    figure:fullDay
  },
  {
    topic:'How long does it take?',
    story:`The time from a start to an end is called a <strong>duration</strong>. A train leaves at 9:45 and arrives at 12:10. How long is the trip?
    <p>Don’t subtract in columns, because 60 minutes make an hour, not 100. Count up instead. Stop at the full hours: 15 minutes to 10:00, 2 hours to 12:00 and 10 minutes to 12:10. Together that’s 2 hours and 25 minutes.</p>
    <p>If it goes past midnight, make a stop there.</p>`,
    label:'From 9:45 to 10:00 is 15 minutes, to 12:00 is 2 hours, and to 12:10 is 10 minutes. Together 2 hours 25 minutes',
    figure:duration
  },
  {
    topic:'Adding times',
    story:`A film takes 2 h 45 min and the way there and back takes 1 h 30 min. Add hours and minutes separately: 3 h 75 min.
    <p>75 minutes is more than an hour, so turn 60 of them into 1 hour. 15 minutes are left, and you get 4 h 15 min.</p>
    <p>This is carrying again. The only difference is that you carry when you reach 60, not 10.</p>`,
    label:'2 h 45 min and 1 h 30 min are 3 h 75 min, which is 4 h 15 min',
    figure:addTime
  },
  {
    topic:'The calendar',
    story:`A <strong>calendar</strong> puts the days in order. A year has 12 months and 365 days. Months have 30 or 31 days, and only February is shorter.
    <p>To remember which is which, make a fist. Count the months on your knuckles and the gaps between them. Months on a knuckle have 31 days. After July, start again at the first knuckle, so July and August are both long.</p>
    <p>365 days are 52 weeks and 1 day. So after a normal year, your birthday moves one day further in the week.</p>`,
    label:'The months go up and down. January, March, May, July, August, October and December have 31 days',
    figure:knuckles
  },
  {
    topic:'Leap years',
    story:`The Earth needs 365 days and almost 6 hours to go around the Sun. After 4 years, that adds up to almost a full day. So every fourth year is a <strong>leap year</strong> with an extra day, February 29.
    <p>“Almost” matters. It’s a little too much, so some leap years are left out. The rule since 1582: a year is a leap year if 4 divides it. If 100 divides it too, it’s only a leap year if 400 also divides it.</p>
    <p>Without leap years, January would slowly move into another season.</p>`,
    label:'2028 and 2000 are leap years. 2027 and 2100 are not',
    figure:leapYears
  },
  {
    topic:'Coins',
    story:`The first <strong>coins</strong> were made about 2,600 years ago in Lydia, which is part of Turkey today. Until then, people traded goods or weighed metal. With coins, they could just count.
    <p>In most countries, 100 small units make a large one: 100 cents are 1 dollar or 1 euro. Prices use a dot, or in some countries a comma: 4.35 dollars are 4 dollars and 35 cents.</p>
    <p>To pay with few coins, always take the largest one that still fits. With coins of 50, 20, 10, 5, 2 and 1, you need five of them for 87 cents.</p>`,
    label:'87 cents made with coins of 50, 20, 10, 5 and 2',
    figure:coinsFor87
  },
  {
    topic:'Getting change',
    story:`Something costs 13 dollars and 60 cents, and you pay with a 20-dollar bill. What you get back is your <strong>change</strong>.
    <p>Many people at a checkout don’t subtract. They count up from the price: 40 cents make 14 dollars, and 6 dollars more make 20. So the change is 6 dollars and 40 cents.</p>
    <p>You’ve seen this before. It works for numbers, for times and for money, because a difference is always the way from one to the other.</p>`,
    label:'From 13 dollars 60 cents it is 40 cents to 14 dollars and 6 dollars to 20 dollars',
    figure:change
  },
  {
    topic:'Check yourself',
    story:`Use paper where you need it, and look at the answer afterward.` + practice([
      ['What is 7:50 p.m. in 24-hour time?','19:50.'],
      ['A film starts at 18:40 and takes 2 h 35 min. When does it end?','At 21:15. 18:40 and 2 hours is 20:40, and 35 minutes more is 21:15.'],
      ['You sleep from 22:30 to 6:15. How long is that?','7 h 45 min. It’s 1 h 30 min to midnight and 6 h 15 min after it.'],
      ['Is 2040 a leap year? And was 1900 one?','2040 is, because 4 divides it. 1900 wasn’t, because 100 divides it and 400 doesn’t.'],
      ['You pay 6 dollars and 25 cents with a 10-dollar bill. How much change do you get?','3 dollars and 75 cents. 75 cents make 7 dollars, and 3 dollars more make 10.']
    ])
  },
  {
    topic:'You did it',
    story:`That was the last chapter of Arithmetic. You can now calculate with whole and negative numbers, and you can tell whether a result makes sense.
    <p>The same few ideas came back again and again: make groups, split a hard problem into easy ones, and go backward to check.</p>
    <p>From here you can go two ways. <a href="${courseUrl('Rational numbers')}">Rational numbers</a> fills the gaps between the whole numbers, with fractions, decimals and percentages. <a href="${courseUrl('Block coding')}">Block coding</a> shows you how to make a computer do the calculating.</p>`,
    label:'The 12 chapters of this course. You finished all of them',
    figure:()=>chapterList('Arithmetic',12)
  }
];
