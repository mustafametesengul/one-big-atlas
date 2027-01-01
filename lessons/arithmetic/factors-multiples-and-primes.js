function rectangles() {
  return dots(36,66,1,12,'var(--read)',32,12) + text(470,71,'1 × 12','big') +
    reveal(1,dots(36,130,2,6,'var(--write)',32,12) + text(470,154,'2 × 6','big')) +
    reveal(2,dots(36,226,3,4,'var(--up)',32,12) + text(470,266,'3 × 4','big')) +
    reveal(4,text(270,346,'Factors of 12: 1, 2, 3, 4, 6, 12','flow','var(--muted)'));
}

function multiples() {
  const {at,svg} = numberLine(0,20,{y:180,label:4});
  return svg + [0,1,2,3,4].map(i=>reveal(i,hop(at(i*4),at(i*4+4),170,'+ 4','var(--write)',40) + dot(at(i*4+4),180,'var(--up)',8))).join('') +
    text(270,282,'4, 8, 12, 16, 20, …','big','var(--up)') + text(270,322,'the multiples of 4','flow','var(--muted)');
}

function rules() {
  return [['2','The last digit is even','358'],['3','3 divides the sum of the digits','471'],['5','The last digit is 0 or 5','385'],
    ['9','9 divides the sum of the digits','738'],['10','The last digit is 0','690']].map(([number,rule,example],i)=>{
    const y = 20+i*68;
    return box(14,y,512,58) + text(46,y+37,number,'big','var(--blue)') + text(246,y+34,rule,'flow') + text(478,y+37,example,'big','var(--up)');
  }).join('');
}

function primeOrNot() {
  return text(140,50,'6 is composite','flow','var(--write)') + dots(60,96,1,6,'var(--write)',32,12) +
    reveal(1,dots(108,160,2,3,'var(--write)',32,12)) + text(140,246,'1 × 6 and 2 × 3','flow','var(--muted)') +
    line(270,36,270,262,'var(--line)') +
    text(404,50,'7 is prime','flow','var(--up)') + dots(308,96,1,7,'var(--up)',32,12) +
    reveal(3,dots(356,160,1,4,'var(--muted)',32,12) + dots(356,192,1,3,'var(--muted)',32,12) +
      `<circle cx="452" cy="192" r="12" fill="none" stroke="var(--down)" stroke-width="2" stroke-dasharray="4 4"/>`) +
    text(404,246,'only 1 × 7','flow','var(--muted)') + text(270,312,'2, 3, 5, 7, 11, 13, 17, 19, …','big','var(--up)') +
    text(270,346,'the first primes','flow','var(--muted)');
}

function sieve() {
  const primes = [2,3,5,7];
  return Array.from({length:50},(_,i)=>{
    const number = i+1;
    const x = 20+i%10*50;
    const y = 18+Math.floor(i/10)*62;
    const by = primes.findIndex(prime=>number%prime===0 && number!==prime);
    const cell = (color,content) => tile(x,y,46,56,number,color,'big') + content;
    const gone = `<g opacity=".35">${tile(x,y,46,56,number,undefined,'big')}</g>` + line(x+10,y+46,x+36,y+10,'var(--down)',2);
    return number===1 ? gone : by<0 ? cell('var(--up)','') : reveal(by*2+1,gone);
  }).join('') + text(270,354,'Green numbers are prime','flow','var(--up)');
}

function factorTree() {
  const node = (x,y,number,prime) => `<circle cx="${x}" cy="${y}" r="27" fill="${prime ? tint('var(--up)') : '#171f30'}" stroke="${prime ? 'var(--up)' : 'var(--muted)'}" stroke-width="2"/>` +
    text(x,y+8,number,'big');
  return line(270,50,160,130) + line(270,50,380,130) + node(270,50,60) +
    reveal(1,line(160,130,105,210) + line(160,130,215,210) + line(380,130,325,210) + line(380,130,435,210) + node(160,130,6) + node(380,130,10)) +
    reveal(3,node(105,210,2,true) + node(215,210,3,true) + node(325,210,2,true) + node(435,210,5,true)) +
    reveal(5,text(270,294,'60 = 2 × 2 × 3 × 5','big') + text(270,342,power('= 2',2,' × 3 × 5'),'big','var(--up)'));
}

function ribbons() {
  const ribbon = (y,length,color) => Array.from({length:length/6},(_,i)=>
    reveal(i+1,box(60+i*150,y,146,54,color,tint(color)) + text(133+i*150,y+33,'6 m','flow'))).join('');
  return text(150,40,'12 meters','flow','var(--read)') + ribbon(54,12,'var(--read)') +
    text(150,150,'18 meters','flow','var(--write)') + ribbon(164,18,'var(--write)') +
    text(270,270,'12: 1, 2, 3, 4, 6, 12','flow','var(--read)') + text(270,298,'18: 1, 2, 3, 6, 9, 18','flow','var(--write)') +
    text(270,346,'The greatest in both lists is 6','flow','var(--up)');
}

function buses() {
  const x = minutes => 40+minutes*18.4;
  const row = (y,every,color,name) => text(x(0)+50,y-38,name,'flow',color) + line(x(0)-10,y,x(25),y) +
    Array.from({length:24/every+1},(_,i)=>reveal(i*every/6,dot(x(i*every),y,i*every===24 || !i ? 'var(--up)' : color,11) +
      text(x(i*every),y+34,i*every,'flow','var(--muted)'))).join('');
  return row(100,6,'var(--read)','bus A') + row(220,8,'var(--write)','bus B') +
    reveal(4,`<path d="M${x(24)} 142V200" stroke="var(--up)" stroke-width="2.5" stroke-dasharray="5 5"/>`) +
    text(270,316,'After 24 minutes, both','flow','var(--up)') + text(270,342,'buses leave together again','flow','var(--up)');
}

function oneWay() {
  return text(270,50,'easy','flow','var(--up)') + tile(40,70,180,76,'13 × 17','var(--line)','big') +
    pointer([[226,108],[314,108]],'var(--up)') + tile(320,70,180,76,'221','var(--up)','digit') +
    text(270,216,'hard','flow','var(--down)') + tile(320,236,180,76,'221','var(--line)','digit') +
    pointer([[314,274],[226,274]],'var(--down)') + tile(40,236,180,76,'? × ?','var(--down)','big');
}

const slides = [
  {
    topic:'Factors',
    story:`You have 12 chairs and want to put them in equal rows. How many ways are there? 1 row of 12, 2 rows of 6 or 3 rows of 4. You can also turn each of them on its side.
    <p>Every number that appears there is a <strong>factor</strong> of 12: 1, 2, 3, 4, 6 and 12. A factor divides the number with no remainder. 5 isn’t a factor of 12, because 2 chairs would be left.</p>
    <p>In everyday language, a factor is something that influences a result. Here it’s always a number that divides another one.</p>`,
    label:'12 dots as 1 row of 12, 2 rows of 6 and 3 rows of 4. The factors of 12 are 1, 2, 3, 4, 6 and 12',
    figure:rectangles
  },
  {
    topic:'Multiples',
    story:`Count in steps of 4: 4, 8, 12, 16, 20 and so on. These are the <strong>multiples</strong> of 4. They are exactly the products in row 4 of the multiplication table, and they never end.
    <p>Factors and multiples are two sides of the same thing. 4 is a factor of 12, and 12 is a multiple of 4.</p>
    <p>If you mix them up, remember that a number has only a few factors, but many multiples.</p>`,
    label:'Steps of 4 on a number line lead to 4, 8, 12, 16 and 20',
    figure:multiples
  },
  {
    topic:'Divisibility rules',
    story:`Can you divide 471 by 3 with no remainder? You can find out without dividing. Add the digits: 4 + 7 + 1 = 12. 3 divides 12, so 3 divides 471 too. This is a <strong>divisibility rule</strong>.
    <p>Why does it work? 100 is 99 + 1, and 10 is 9 + 1. 99 and 9 can always be divided by 3. So only the ones that are left matter, and their number is the sum of the digits.</p>
    <p>The same reason makes the rule for 9 work.</p>`,
    label:'Rules to see if 2, 3, 5, 9 or 10 divides a number, each with an example',
    figure:rules
  },
  {
    topic:'Prime numbers',
    story:`Some numbers of chairs fit only in one long row. 7 is one of them. A <strong>prime number</strong> has exactly two factors: 1 and itself.
    <p>A number with more than two factors is a <strong>composite number</strong>, such as 6. You can break it into smaller numbers: 2 × 3.</p>
    <p>The number 1 is neither. It has only one factor. And 2 is the only even prime, because 2 divides all other even numbers.</p>`,
    label:'6 dots can form 2 rows of 3, so 6 is composite. 7 dots form only one row, so 7 is prime',
    figure:primeOrNot
  },
  {
    topic:'The sieve of Eratosthenes',
    story:`How do you find all primes up to 50? More than 2,000 years ago, Eratosthenes had a simple idea: cross out everything that isn’t prime.
    <p>Cross out 1. Keep 2, and cross out all its other multiples. The next number that’s left is 3. Keep it and cross out its other multiples. Do the same with 5 and 7.</p>
    <p>You can stop there. A composite number up to 50 always has a factor of 7 or less, because 8 × 8 is already more than 50. Everything that’s left is prime.</p>`,
    label:'The numbers from 1 to 50. After crossing out the multiples of 2, 3, 5 and 7, only the primes are left',
    figure:sieve
  },
  {
    topic:'Prime factorization',
    story:`Break 60 into smaller numbers until only primes are left: 60 = 6 × 10, then 6 = 2 × 3 and 10 = 2 × 5. So 60 = 2 × 2 × 3 × 5. This is its <strong>prime factorization</strong>.
    <p>You could have started with 4 × 15 or 2 × 30. Try it: in the end you always get the same primes.</p>
    <p>That’s why primes are so important. Every whole number above 1 is a prime or is built from primes, and there’s only one way to do it.</p>`,
    label:'60 splits into 6 and 10, and then into the primes 2, 3, 2 and 5',
    figure:factorTree
  },
  {
    topic:'The greatest common factor',
    story:`You have one ribbon of 12 meters and one of 18 meters. You want to cut both into pieces of the same length, with nothing left over. What’s the longest possible piece?
    <p>The length has to be a factor of 12 and of 18. Write down both lists and look for the largest number that’s in both: 6. This is the <strong>greatest common factor</strong> of 12 and 18.</p>
    <p>It’s also called the greatest common divisor. You’ll need it soon to make fractions simpler.</p>`,
    label:'Ribbons of 12 and 18 meters can both be cut into pieces of 6 meters',
    figure:ribbons
  },
  {
    topic:'The least common multiple',
    story:`Bus A leaves every 6 minutes and bus B every 8 minutes. They just left at the same time. When does that happen again?
    <p>It has to be a multiple of 6 and of 8. The multiples of 6 are 6, 12, 18, 24 and so on. The multiples of 8 are 8, 16, 24 and so on. The first number in both lists is 24. This is the <strong>least common multiple</strong>.</p>
    <p>You could also use 6 × 8 = 48. That’s a common multiple too, but not always the smallest one.</p>`,
    label:'Bus A leaves every 6 minutes and bus B every 8 minutes. After 24 minutes they leave together again',
    figure:buses
  },
  {
    topic:'Primes keep secrets',
    story:`Multiplying 13 × 17 takes a moment: 221. Now go the other way. If somebody gives you 221 and asks for its two prime factors, you have to try one prime after the other.
    <p>With primes that have hundreds of digits, the first direction still takes a computer almost no time. For the second, all the computers we have today would need far too long.</p>
    <p>Many secret codes on the internet depend on this. And there are always new primes to use: Euclid proved about 2,300 years ago that they never end.</p>`,
    label:'Multiplying 13 by 17 is easy. Finding the two prime factors of 221 is hard',
    figure:oneWay
  },
  {
    topic:'Check yourself',
    story:`Use paper where you need it, and look at the answer afterward.` + practice([
      ['What are the factors of 18?','1, 2, 3, 6, 9 and 18.'],
      ['Is 51 a prime number?','No. 5 + 1 = 6, so 3 divides it: 51 = 3 × 17.'],
      ['What is the prime factorization of 84?','84 = 2 × 2 × 3 × 7, or 2<sup>2</sup> × 3 × 7.'],
      ['What is the greatest common factor of 20 and 30?','10.'],
      ['What is the least common multiple of 4 and 6?','12. 4 × 6 = 24 is a common multiple too, but it isn’t the smallest one.'],
      ['Does 9 divide 7,416?','Yes. 7 + 4 + 1 + 6 = 18, and 9 divides 18.']
    ])
  }
];
