function twoAnswers() {
  const way = (x,title,steps,result,good) => text(x,126,title,'flow','var(--muted)') +
    steps.map((step,i)=>tile(x-105,144+i*66,210,54,step,'var(--line)','big')).join('') +
    text(x,320,result,'digit',good ? 'var(--up)' : 'var(--down)') + text(x,350,good ? 'right' : 'wrong','flow',good ? 'var(--up)' : 'var(--down)');
  return text(270,66,'2 + 3 × 4','digit') + reveal(0,way(140,'plus first',['2 + 3 = 5','5 × 4 = 20'],20,false)) +
    reveal(2,way(400,'times first',['3 × 4 = 12','2 + 12 = 14'],14,true));
}

function bagsFirst() {
  return text(70,80,'2 apples','flow','var(--read)') + dots(50,154,1,2,'var(--read)',40,15) + text(142,164,'+','digit') +
    text(345,80,'3 bags of 4','flow','var(--write)') + [0,1,2].map(i=>
      box(180+i*115,104,100,100,'var(--write)') + dots(212+i*115,136,2,2,'var(--write)',36,14)).join('') +
    reveal(1,text(270,272,'2 + 3 × 4','digit')) + reveal(3,text(270,328,'= 2 + 12 = 14','digit','var(--up)'));
}

function parenthesesFirst() {
  return [0,1,2,3].map(i=>reveal(i,box(16+i*130,70,118,130,'var(--blue)') + dots(55+i*130,106,1,2,'var(--read)',40,14) +
      dots(45+i*130,156,1,3,'var(--write)',30,13))).join('') +
    text(270,44,'4 bags, each with 2 + 3 apples','flow','var(--muted)') +
    text(270,272,'(2 + 3) × 4','digit') + reveal(5,text(270,328,'= 5 × 4 = 20','digit','var(--up)'));
}

function order() {
  return [['Parentheses','( )','var(--blue)'],['Exponents and roots',power(3,2,' √9'),'var(--read)'],
    ['Multiply and divide','×  ÷','var(--write)'],['Add and subtract','+  −','var(--up)']].map(([name,signs,color],i)=>{
    const y = 20+i*86;
    return reveal(i,box(20,y,500,72,color) + text(56,y+45,i+1,'big',color) + text(206,y+(i>1 ? 32 : 42),name,'flow') +
      (i>1 ? text(206,y+55,'from left to right','cell','var(--muted)') : '') + text(430,y+45,signs,'big',color));
  }).join('');
}

function leftToRight() {
  return [[130,['10 − 4 + 3','6 + 3','9'],'not 10 − 7 = 3'],[410,['24 ÷ 4 × 2','6 × 2','12'],'not 24 ÷ 8 = 3']].map(([x,steps,wrong],i)=>
    steps.map((step,j)=>reveal(i*4+j,tile(x-105,40+j*84,210,58,step,j===2 ? 'var(--up)' : 'var(--line)','big') +
      (j ? pointer([[x,40+j*84-24],[x,40+j*84-3]]) : ''))).join('') + text(x,326,wrong,'flow','var(--down)')).join('');
}

function example() {
  return [[power('20 − 2 × (1 + 2)',2,' + 5'),'the question'],
    [power('20 − 2 × 3',2,' + 5'),'parentheses'],['20 − 2 × 9 + 5','exponent'],['20 − 18 + 5','multiply'],['2 + 5','subtract'],['7','add']].map(([step,name],i)=>{
    const y = 52+i*58;
    return reveal(i*2,text(200,y,step,'big',i===5 ? 'var(--up)' : 'var(--ink)') + text(456,y-2,name,'flow','var(--muted)')) +
      (i<5 ? line(40,y+20,520,y+20,'var(--line)',1) : '');
  }).join('');
}

function commute() {
  return [['3 + 5','5 + 3','8','8'],['4 × 6','6 × 4','24','24'],['12 − 4','4 − 12','8','not 8'],['12 ÷ 3','3 ÷ 12','4','not 4']].map(([one,other,first,second],i)=>{
    const y = 26+i*84;
    const good = i<2;
    const color = good ? 'var(--up)' : 'var(--down)';
    return box(20,y,500,68,color) + text(106,y+42,one,'big') + text(270,y+44,good ? '=' : '≠','digit',color) + text(408,y+42,other,'big');
  }).join('');
}

function regroup() {
  const tree = (x,parts,inner,result,steps,color) => text(x,48,parts,'big') + tile(x-105,84,210,56,inner[0],'var(--line)','big') +
    pointer([[x,140],[x,172]]) + tile(x-105,174,210,56,inner[1],'var(--line)','big') + pointer([[x,230],[x,262]]) +
    tile(x-105,264,210,56,result,color,'big') + text(x,350,steps,'flow','var(--muted)');
  return tree(140,'(17 × 25) × 4',['17 × 25 = 425','425 × 4'],'1,700','needs paper','var(--up)') +
    tree(400,'17 × (25 × 4)',['25 × 4 = 100','17 × 100'],'1,700','in your head','var(--up)');
}

const slides = [
  {
    topic:'One question, two answers',
    story:`What is 2 + 3 × 4? If you add first, you get 20. If you multiply first, you get 14. Both calculations are correct, but only one of them can be what the writer meant.
    <p>So people all over the world agreed on an <strong>order of operations</strong>. An operation is a step such as adding or multiplying. By this agreement, the answer is 14.</p>
    <p>Try it on your own calculator. Most phones say 14, but some simple ones just go from left to right and say 20.</p>`,
    label:'2 + 3 × 4 is 20 if you add first and 14 if you multiply first. 14 is right',
    figure:twoAnswers
  },
  {
    topic:'Multiplication comes first',
    story:`The rule isn’t random. 3 × 4 is a short way to write 3 groups of 4. Think of 2 loose apples and 3 bags with 4 apples each.
    <p>You can’t add the 2 apples to the 3 bags, because they’re different things. Open the bags first: that’s 12 apples. Then add the 2 loose ones.</p>
    <p>So multiplication and division come <strong>before</strong> addition and subtraction.</p>`,
    label:'2 apples and 3 bags of 4 apples are 2 + 12 = 14 apples',
    figure:bagsFirst
  },
  {
    topic:'Parentheses',
    story:`What if you do want to add first? Then put the sum in <strong>parentheses</strong>: (2 + 3) × 4. They say “do this part first”. Now it’s 5 × 4 = 20.
    <p>Parentheses are also called round brackets. If there are parentheses inside other ones, start with the inner ones.</p>
    <p>You can also use them where they aren’t needed. 2 + (3 × 4) is the same as 2 + 3 × 4, but easier to read.</p>`,
    label:'4 bags with 2 + 3 apples each are 5 × 4 = 20 apples',
    figure:parenthesesFirst
  },
  {
    topic:'The whole order',
    story:`Now add exponents and roots, and the list is complete. Go through it from top to bottom.
    <p>Many people remember it with a made-up word such as PEMDAS or BODMAS. Be careful with those: the M comes before the D in one of them and after it in the other. In fact, multiplying and dividing are <strong>equally strong</strong>, and so are adding and subtracting.</p>
    <p>A root covers everything below its sign, as if there were parentheses: √(9 + 16) = √25 = 5.</p>`,
    label:'The order: parentheses, exponents and roots, then multiply and divide, then add and subtract',
    figure:order
  },
  {
    topic:'From left to right',
    story:`If operations are equally strong, work <strong>from left to right</strong>, the way you read.
    <p>For 10 − 4 + 3, subtract first and then add: 9. If you added 4 + 3 first, you’d take away the 3 too, although it should be added.</p>
    <p>For 24 ÷ 4 × 2, divide first: 12. If that isn’t what you mean, use parentheses. Nobody can misread 24 ÷ (4 × 2).</p>`,
    label:'10 − 4 + 3 is 6 + 3 = 9, and 24 ÷ 4 × 2 is 6 × 2 = 12',
    figure:leftToRight
  },
  {
    topic:'Step by step',
    story:`With a long calculation, don’t try to do everything at once. In each line, do one step and copy the rest.
    <p>Here the parentheses come first, then the exponent, then the multiplication. At the end, only minus and plus are left, so go from left to right.</p>
    <p>It looks like more writing, but it’s faster than searching for a mistake. If the result is wrong, you can see in which line it happened.</p>`,
    label:'20 − 2 × (1 + 2) squared + 5, solved line by line. The result is 7',
    figure:example
  },
  {
    topic:'Swapping',
    story:`Some operations let you swap the two numbers. 3 + 5 is the same as 5 + 3, and 4 × 6 is the same as 6 × 4. You saw this with the rows of dots. Addition and multiplication are <strong>commutative</strong>.
    <p>Subtraction and division aren’t. Having 12 and paying 4 is fine. Having 4 and paying 12 is a problem, and the next chapter is about exactly that.</p>`,
    label:'Addition and multiplication can be swapped. Subtraction and division cannot',
    figure:commute
  },
  {
    topic:'Regrouping',
    story:`In 2 + 3 + 4 it doesn’t matter which plus you do first: (2 + 3) + 4 and 2 + (3 + 4) are both 9. It’s the same with 2 × 3 × 4. Addition and multiplication are <strong>associative</strong>.
    <p>Together with swapping, this makes hard calculations easy. 17 × 25 × 4 looks like work, but 25 × 4 is 100, so the answer is 1,700. Look for pairs that make 10 or 100 before you start.</p>
    <p>Subtraction isn’t associative: (10 − 4) − 3 = 3, but 10 − (4 − 3) = 9.</p>`,
    label:'17 × 25 × 4 is 1,700. It is easy if you calculate 25 × 4 = 100 first',
    figure:regroup
  },
  {
    topic:'Check yourself',
    story:`Write down one step per line, and look at the answer afterward.` + practice([
      ['7 + 2 × 5','17, because 7 + 10 = 17.'],
      ['18 − 6 + 2','14. Go from left to right: 12 + 2.'],
      ['36 ÷ 6 × 3','18. Go from left to right: 6 × 3.'],
      ['2 × 3<sup>2</sup>','18. The exponent belongs only to the 3, so it’s 2 × 9.'],
      ['Where do parentheses have to go, so that 4 + 4 ÷ 4 makes 2?','(4 + 4) ÷ 4 = 8 ÷ 4 = 2. Without them it’s 5.'],
      ['Calculate 5 × 37 × 2 in your head.','370. Swap and regroup: 5 × 2 = 10, and 10 × 37 = 370.']
    ])
  }
];
