function thermometer() {
  const y = degrees => 187-degrees*26;
  return box(112,26,36,290,'var(--muted)') + `<circle cx="130" cy="330" r="26" fill="${tint('var(--read)')}" stroke="var(--read)" stroke-width="2"/>` +
    `<path d="M130 322V${y(-2)}" stroke="var(--read)" stroke-width="12" stroke-linecap="round"/>` +
    [5,4,3,2,1,0,-1,-2,-3,-4].map(n=>line(150,y(n),n ? 162 : 174,y(n),n ? 'var(--muted)' : 'var(--ink)') +
      text(192,y(n)+6,signed(n),'flow',n>0 ? 'var(--write)' : n ? 'var(--read)' : 'var(--ink)')).join('') +
    reveal(0,text(310,y(3)+6,'evening','flow','var(--write)') + pointer([[266,y(3)],[218,y(3)]],'var(--write)')) +
    reveal(2,pointer([[390,y(3)],[390,y(-2)]],'var(--read)') + text(458,y(.5)+6,'5 less','flow','var(--read)')) +
    reveal(4,text(310,y(-2)+6,'night','flow','var(--read)') + pointer([[266,y(-2)],[218,y(-2)]],'var(--read)') +
      text(380,336,'3 − 5 = −2','digit','var(--up)'));
}

function integers() {
  const {at,svg} = numberLine(-5,5,{y:160});
  const part = (from,to,y,label,color) => `<path d="M${from} ${y-12}V${y}H${to}V${y-12}" fill="none" stroke="${color}" stroke-width="2.5"/>` +
    text((from+to)/2,y+26,label,'flow',color);
  return svg + [-5,-4,-3,-2,-1].map(n=>dot(at(n),160,'var(--read)',8)).join('') + dot(at(0),160,'var(--ink)',8) +
    [1,2,3,4,5].map(n=>dot(at(n),160,'var(--write)',8)).join('') +
    text(155,112,'negative','flow','var(--read)') + text(270,112,'zero','flow') + text(385,112,'positive','flow','var(--write)') +
    part(at(0)-8,520,234,'whole numbers','var(--write)') + part(20,520,302,'integers','var(--up)');
}

function opposites() {
  const {at,svg} = numberLine(-5,5,{y:200});
  return svg + reveal(0,hop(at(0),at(4),190,'4 steps','var(--write)',60) + dot(at(4),200,'var(--write)')) +
    reveal(2,hop(at(0),at(-4),190,'4 steps','var(--read)',60) + dot(at(-4),200,'var(--read)')) +
    text(270,300,'4 + (−4) = 0','digit','var(--up)');
}

function colder() {
  const {at,svg} = numberLine(-8,2,{y:190});
  return text(270,60,'larger numbers are further right','flow','var(--muted)') + pointer([[100,84],[440,84]]) + svg +
    dot(at(-7),190,'var(--read)') + dot(at(-2),190,'var(--write)') +
    text(at(-7),150,'−7 degrees','flow','var(--read)') + text(at(-2),150,'−2 degrees','flow','var(--write)') +
    text(270,310,'−7 &lt; −2','digit','var(--up)');
}

function addSigned() {
  return [[2,-5,120,'var(--read)'],[-4,6,290,'var(--write)']].map(([start,change,y,color],i)=>{
    const {at,svg} = numberLine(-5,5,{y});
    const sum = start+change;
    return svg + dot(at(start),y,'var(--ink)',8) + reveal(i*3,hop(at(start),at(sum),y-10,'',color,34)) +
      reveal(i*3+1,dot(at(sum),y,'var(--up)',8)) +
      text(270,y-76,`${signed(start)} + ${change<0 ? `(${signed(change)})` : change} = ${signed(sum)}`,'big');
  }).join('');
}

// Calculations below each other that change by the same step every time.
function pattern(rows,from,step,note) {
  return rows.map(([calculation,result],i)=>{
    const y = 22+i*62;
    const fresh = i>=from;
    return reveal(i,box(40,y,300,50,fresh ? 'var(--up)' : 'var(--line)') + text(146,y+33,calculation,'big') +
      text(238,y+33,'=','big','var(--muted)') + text(292,y+33,signed(result),'big',fresh ? 'var(--up)' : 'var(--ink)')) +
      (i ? reveal(i,pointer([[348,y-32],[390,y-32],[390,y+25],[349,y+25]],'var(--write)') + text(442,y+2,step,'flow','var(--write)')) : '');
  }).join('') + text(270,356,note,'flow','var(--muted)');
}
const subtracting = () => pattern([['3 − 2',1],['3 − 1',2],['3 − 0',3],['3 − (−1)',4],['3 − (−2)',5]],3,'1 more','Take away less, and more is left');
const multiplying = () => pattern([['2 × (−3)',-6],['1 × (−3)',-3],['0 × (−3)',0],['(−1) × (−3)',3],['(−2) × (−3)',6]],3,'3 more','Every step adds 3');

function signRules() {
  return [['4 × 3','12','same signs'],['(−4) × (−3)','12','same signs'],
    ['4 × (−3)','−12','different signs'],['(−4) × 3','−12','different signs']].map(([calculation,result,signs],i)=>{
    const color = i<2 ? 'var(--write)' : 'var(--read)';
    const x = 14+i%2*260;
    const y = 16+Math.floor(i/2)*160;
    return box(x,y,252,148,color) + text(x+126,y+46,calculation,'big') + text(x+126,y+90,result,'digit',color) +
      text(x+126,y+126,signs,'flow','var(--muted)');
  }).join('') + text(270,356,'It’s the same for division','flow','var(--muted)');
}

const slides = [
  {
    topic:'Less than nothing',
    story:`It’s 3 degrees in the evening, and during the night it gets 5 degrees colder. After 3 steps you’re at 0, and there are still 2 steps to go. So numbers have to continue below zero: it’s now −2 degrees.
    <p>A number below zero is a <strong>negative number</strong>. Read −2 as “negative 2” or “minus 2”.</p>
    <p>About 2,000 years ago, people in China calculated with red rods for positive numbers and black rods for negative ones. In Europe, some mathematicians still called negative numbers absurd in the 16th century. Today every bank account can have one.</p>`,
    label:'A thermometer falls from 3 degrees by 5 degrees to −2 degrees',
    figure:thermometer
  },
  {
    topic:'Integers',
    story:`The number line now goes on to the left of zero. Numbers to the right of zero are <strong>positive</strong> and numbers to the left are negative. Zero itself is neither.
    <p>The whole numbers and the negative numbers −1, −2, −3 and so on are together called the <strong>integers</strong>. They have no end on either side.</p>
    <p>A positive number can have a plus sign, as in +5, but usually we leave it out.</p>`,
    label:'The integers on a number line: negative numbers, zero and positive numbers',
    figure:integers
  },
  {
    topic:'Opposites',
    story:`4 and −4 are equally far from zero, but on different sides. Each is the <strong>opposite</strong> of the other. (In a triangle, <em>opposite</em> means something else: the side across from an angle.)
    <p>A number and its opposite always add up to 0. If you own 4 coins and owe 4, you have nothing.</p>
    <p>Take the opposite twice and you’re back where you started. The opposite of −4 is 4, so −(−4) = 4.</p>`,
    label:'4 and −4 are both 4 steps away from zero, so 4 + (−4) = 0',
    figure:opposites
  },
  {
    topic:'Which is larger?',
    story:`Which is larger, −7 or −2? The 7 makes it tempting to say −7. But think of the weather: −7 degrees is colder than −2 degrees. So −7 is less: −7 &lt; −2.
    <p>On the number line, the number further to the right is always the larger one. That works for positive numbers, negative numbers and zero.</p>
    <p>So every negative number is less than 0, and 0 is less than every positive number.</p>`,
    label:'−7 is further left than −2 on the number line, so −7 is less than −2',
    figure:colder
  },
  {
    topic:'Adding',
    story:`Start at the first number. If you add a <strong>positive</strong> number, go to the right. If you add a <strong>negative</strong> number, go to the left.
    <p>2 + (−5): start at 2 and go 5 steps to the left, to −3. That’s the same as 2 − 5. The parentheses only keep the two signs apart.</p>
    <p>It also helps to think of money. Negative numbers are debts. If you owe 4 and get 6, you can pay your debt and keep 2: −4 + 6 = 2.</p>`,
    label:'On number lines, 2 + (−5) goes left to −3, and −4 + 6 goes right to 2',
    figure:addSigned
  },
  {
    topic:'Subtracting a negative number',
    story:`What is 3 − (−2)? Follow the pattern. Each line takes away 1 less than the line before, so the result grows by 1. After 3 − 0 = 3 come 3 − (−1) = 4 and 3 − (−2) = 5.
    <p>So <strong>subtracting a number is the same as adding its opposite</strong>: 3 − (−2) = 3 + 2.</p>
    <p>With money, it makes sense too. If somebody takes away a debt of 2, you’re richer by 2.</p>`,
    label:'3 − 2, 3 − 1, 3 − 0, 3 − (−1) and 3 − (−2) are 1, 2, 3, 4 and 5',
    figure:subtracting
  },
  {
    topic:'Multiplying',
    story:`2 × (−3) means two debts of 3, so it’s −6. That part is easy. But what could (−2) × (−3) mean?
    <p>The pattern helps again. Going down, the first number gets smaller by 1, and the result grows by 3: −6, −3, 0. If the pattern goes on, the next results have to be 3 and 6.</p>
    <p>So <strong>a negative number times a negative number is positive</strong>. Any other answer would break the rules that work for all other numbers.</p>`,
    label:'2, 1, 0, −1 and −2 times −3 are −6, −3, 0, 3 and 6',
    figure:multiplying
  },
  {
    topic:'The sign rules',
    story:`For multiplying and dividing, first ignore the signs and calculate. Then look at them: if they’re the same, the result is positive. If they’re different, it’s negative.
    <p>This rule is <strong>only</strong> for multiplying and dividing. −4 + (−3) is −7, although the signs are the same. To add, think of the number line.</p>
    <p>Because of this rule, 9 is the square of 3 and also of −3. The sign √ always means the one that isn’t negative, so √9 = 3.</p>`,
    label:'Two numbers with the same sign have a positive product. With different signs, it is negative',
    figure:signRules
  },
  {
    topic:'Check yourself',
    story:`Draw a number line if it helps, and look at the answer afterward.` + practice([
      ['Put these in order, starting with the smallest: −3, 2, −8, 0.','−8, −3, 0, 2.'],
      ['−6 + 4','−2. Start at −6 and go 4 steps to the right.'],
      ['−2 − (−7)','5, because −2 + 7 = 5.'],
      ['(−4) × 5','−20. The signs are different.'],
      ['(−18) ÷ (−6)','3. The signs are the same. Check: 3 × (−6) = −18.'],
      ['It was −4 degrees in the morning and it’s 7 degrees now. How much warmer is it?','11 degrees, because 7 − (−4) = 7 + 4 = 11.']
    ])
  }
];
