function hands() {
  const bar = (y,parts,color,label,result) => text(130,y-14,label,'flow','var(--muted)') +
    Array.from({length:parts},(_,i)=>`<rect x="${30+i*(480/parts)}" y="${y}" width="${480/parts}" height="44" fill="${tint(color)}" stroke="${color}" stroke-width="2"/>`).join('') +
    text(420,y-14,result,'flow',color);
  return bar(54,9,'var(--read)','Ada’s hands','9 hands') + bar(154,10,'var(--write)','Leo’s hands','10 hands') +
    bar(254,18,'var(--up)','A tape measure','180 centimeters') + text(270,342,'The same table every time','flow','var(--muted)');
}

function metric() {
  const row = (y,name,meaning,units,color) => box(14,y,512,62,color) + text(78,y+38,name,'flow',color) +
    text(214,y+38,meaning,'flow','var(--muted)') + units.map((unit,i)=>text(344+i*70,y+40,unit,'big')).join('');
  return text(344,34,'length','cell','var(--muted)') + text(414,34,'mass','cell','var(--muted)') + text(484,34,'capacity','cell','var(--muted)') +
    row(50,'kilo','1,000 of them','km,kg,'.split(','),'var(--write)') + row(126,'','the basic unit','m,g,L'.split(','),'var(--ink)') +
    row(202,'centi','100 make one','cm,,cL'.split(','),'var(--read)') + row(278,'milli','1,000 make one','mm,mg,mL'.split(','),'var(--blue)');
}

function ruler() {
  const x = centimeters => 45+centimeters*41;
  return box(20,170,500,90,'var(--write)') + Array.from({length:111},(_,i)=>
      line(x(i/10),171,x(i/10),i%10===0 ? 198 : i%5===0 ? 188 : 181,'var(--write)',i%10===0 ? 2 : 1)).join('') +
    Array.from({length:12},(_,i)=>text(x(i),224,i,'flow')).join('') + text(480,248,'cm','cell','var(--muted)') +
    `<path d="M${x(2)} 110H${x(8.2)}L${x(9)} 128L${x(8.2)} 146H${x(2)}Z" fill="${tint('var(--read)')}" stroke="var(--read)" stroke-width="2"/>` +
    line(x(2),150,x(2),168,'var(--up)') + line(x(9),132,x(9),168,'var(--up)') +
    text(x(5.5),84,'from 2 to 9','flow','var(--muted)') + text(270,318,'9 − 2 = 7 centimeters','flow','var(--up)');
}

function masses() {
  const pan = (x,label,detail,color) => line(x,100,x-52,190) + line(x,100,x+52,190) +
    `<path d="M${x-66} 190H${x+66}Q${x+50} 222 ${x} 222Q${x-50} 222 ${x-66} 190Z" fill="${tint(color)}" stroke="${color}" stroke-width="2"/>` +
    text(x,210,label,'flow') + text(x,250,detail,'flow','var(--muted)');
  return line(120,100,420,100,'var(--ink)',5) + line(270,76,270,280,'var(--ink)',5) + line(210,282,330,282,'var(--ink)',5) +
    dot(270,76,'var(--ink)',8) + pan(120,'1 kg','1 L of water','var(--read)') + pan(420,'1,000 g','1,000 paper clips','var(--write)') +
    text(270,336,'1 kilogram = 1,000 grams','flow','var(--up)');
}

function jug() {
  const y = milliliters => 300-milliliters*.24;
  return `<path d="M70 ${y(700)}H240V300Q240 312 228 312H82Q70 312 70 300Z" fill="${tint('var(--read)')}"/>
    <path d="M70 40V300Q70 312 82 312H228Q240 312 240 300V40" fill="none" stroke="var(--ink)" stroke-width="3"/>
    <path d="M70 ${y(700)}H240" stroke="var(--read)" stroke-width="3"/>` +
    [200,400,600,800,1000].map(n=>line(70,y(n),96,y(n),'var(--ink)') + text(130,y(n)+5,n.toLocaleString('en'),'flow')).join('') +
    [100,300,500,700,900].map(n=>line(70,y(n),84,y(n),'var(--ink)')).join('') +
    text(155,346,'milliliters','flow','var(--muted)') + text(400,90,'contains','flow','var(--muted)') + text(400,124,'700 mL','digit','var(--read)') +
    text(400,196,'capacity','flow','var(--muted)') + text(400,230,'1,000 mL','digit') + text(400,272,'= 1 liter','big','var(--up)') ;
}

function ladder() {
  const units = ['km','m','cm','mm'];
  const factors = ['1,000','100','10'];
  return text(270,38,'to a smaller unit: multiply','flow','var(--write)') +
    units.map((unit,i)=>tile(20+i*140,148,80,72,unit,'var(--blue)','digit')).join('') +
    factors.map((factor,i)=>reveal(i,hop(64+i*140,196+i*140,140,`× ${factor}`,'var(--write)',36)) +
      reveal(4-i+2,`<path d="M${196+i*140} 228Q${130+i*140} 300 ${64+i*140} 228" fill="none" stroke="var(--read)" stroke-width="2.5"/>
        <path d="M-9-5L0 0L-9 5Z" transform="translate(${64+i*140} 228) rotate(-133)" fill="var(--read)"/>` +
        text(130+i*140,290,`÷ ${factor}`,'flow','var(--read)'))).join('') +
    text(270,346,'to a larger unit: divide','flow','var(--read)');
}

function sameUnit() {
  return tile(30,40,200,62,'2 m + 35 cm','var(--line)','big') + text(380,76,'37 of what?','flow','var(--down)') +
    reveal(1,pointer([[130,106],[130,150]]) + text(260,134,'2 m = 200 cm','flow','var(--muted)')) +
    reveal(2,tile(30,154,280,62,'200 cm + 35 cm','var(--line)','big')) +
    reveal(3,pointer([[130,220],[130,264]])) + reveal(4,tile(30,268,200,62,'235 cm','var(--up)','big') +
      text(370,304,'or 2 m 35 cm','flow','var(--up)'));
}

function orbiter() {
  return box(20,40,220,110,'var(--write)') + text(130,76,'Program A','flow','var(--muted)') + text(130,118,'sends 100','big','var(--write)') +
    box(300,40,220,110,'var(--read)') + text(410,76,'Program B','flow','var(--muted)') + text(410,118,'reads 100','big','var(--read)') +
    pointer([[246,95],[294,95]]) + text(130,188,'meant in pounds','flow','var(--write)') + text(410,188,'taken as newtons','flow','var(--read)') +
    line(30,218,510,218,'var(--line)') + text(270,262,'100 pounds of force','flow') + text(270,292,'are about 445 newtons','flow') +
    text(270,342,'The unit was missing','flow','var(--down)');
}

const slides = [
  {
    topic:'A number needs a unit',
    story:`“The table is 9 long.” Nine what? A measurement is a number <strong>and a unit</strong>. The unit says what you count.
    <p>For a long time, people used their bodies: hands, feet and steps. But Ada’s hand isn’t as wide as Leo’s, so they get different numbers for the same table. That’s a problem if Ada sells the table and Leo buys it.</p>
    <p>So a good unit has to be the same for everybody.</p>`,
    label:'The same table is 9 of Ada’s hands, 10 of Leo’s hands and 180 centimeters long',
    figure:hands
  },
  {
    topic:'The metric system',
    story:`In the 1790s, France introduced units that were meant “for all people, for all time”. Today nearly all countries use this <strong>metric system</strong>.
    <p>It has two good ideas. There’s one basic unit for each thing: the meter for length, the gram for mass and the liter for capacity. And larger and smaller units are made with powers of ten, just like the places of a number.</p>
    <p>The words at the front tell you the size. <strong>Kilo</strong> means a thousand of them. A hundred <strong>centi</strong> make one, and a thousand <strong>milli</strong> make one.</p>`,
    label:'Kilo means 1,000 of a unit. 100 centi or 1,000 milli make one unit',
    figure:metric
  },
  {
    topic:'Length',
    story:`<strong>Length</strong> is how far it is from one end to the other. A door is about 2 meters high, a finger is about 1 centimeter wide, and a coin is 1 or 2 millimeters thick. For distances between towns, use kilometers.
    <p>Most mistakes with a ruler happen at the start. Put the 0 at the end of the object, and not at the edge of the ruler.</p>
    <p>If you can’t, subtract. This pencil goes from 2 to 9, so it’s 7 centimeters long and not 9.</p>`,
    label:'A pencil on a ruler goes from 2 to 9, so it is 7 centimeters long',
    figure:ruler
  },
  {
    topic:'Mass',
    story:`<strong>Mass</strong> is how much there is of something. A paper clip has a mass of about 1 gram, a liter of water has about 1 kilogram, and a small car has about 1,000 kilograms, which is 1 <strong>metric ton</strong>.
    <p>In everyday life, people call this weight. In physics, weight is something else: the force that pulls you down. On the Moon you’d weigh much less, but your mass would be the same, because you’re still all there.</p>`,
    label:'A scale with 1 kilogram on one side and 1,000 grams on the other is balanced',
    figure:masses
  },
  {
    topic:'Capacity',
    story:`The <strong>capacity</strong> of a container is how much fits inside. A bottle may hold 1 liter, a glass about 250 milliliters and a teaspoon about 5.
    <p>The jug in the picture has a capacity of 1 liter, but at the moment it contains only 700 milliliters. Read the mark at the height of the water, with your eyes at the same level.</p>
    <p>A liter also fits exactly into a cube with sides of 10 centimeters. That’s 10<sup>3</sup> = 1,000 small cubes, and each of them is 1 milliliter.</p>`,
    label:'A jug with a capacity of 1,000 milliliters contains 700 milliliters',
    figure:jug
  },
  {
    topic:'Changing units',
    story:`Changing a measurement from one unit to another is called <strong>unit conversion</strong>. The length stays the same, only the number changes.
    <p>Going to a <strong>smaller</strong> unit, you need more of them, so multiply: 3 m = 300 cm. Going to a <strong>larger</strong> unit, you need fewer, so divide: 4,000 m = 4 km.</p>
    <p>Then ask if the answer makes sense. If your door is suddenly 200 meters high, you went the wrong way.</p>`,
    label:'From kilometers to meters, centimeters and millimeters, multiply by 1,000, 100 and 10. To go back, divide',
    figure:ladder
  },
  {
    topic:'Same units first',
    story:`What is 2 m + 35 cm? It isn’t 37 of anything. You can add and subtract measurements only if they have the <strong>same unit</strong>.
    <p>So change one of them first. 2 meters are 200 centimeters, and 200 + 35 is 235 centimeters. You can also write this as 2 m 35 cm.</p>
    <p>You can’t add 2 meters and 3 kilograms at all. They don’t measure the same thing, and no conversion can change that.</p>`,
    label:'2 m + 35 cm is 200 cm + 35 cm, which is 235 cm',
    figure:sameUnit
  },
  {
    topic:'When units go wrong',
    story:`In 1999, NASA lost a spacecraft at Mars that had cost more than 100 million dollars. One computer program sent numbers in American units. The other one expected metric units. Nobody noticed, and the spacecraft came far too close to the planet.
    <p>A few American units are good to know. An <strong>inch</strong> is between 2 and 3 centimeters, a <strong>foot</strong> is 12 inches, or about 30 centimeters, and a <strong>mile</strong> is about 1,600 meters.</p>
    <p>So always write the unit next to the number.</p>`,
    label:'Program A sends 100 and means pounds. Program B reads 100 and takes it as newtons',
    figure:orbiter
  },
  {
    topic:'Check yourself',
    story:`Use paper where you need it, and look at the answer afterward.` + practice([
      ['How many meters are 7 kilometers?','7,000 meters. The unit gets smaller, so multiply by 1,000.'],
      ['Write 250 centimeters with meters and centimeters.','2 m 50 cm, because 200 centimeters are 2 meters.'],
      ['How many glasses of 250 milliliters can you fill from 2 liters?','8, because 2,000 ÷ 250 = 8.'],
      ['You cut 35 centimeters from a ribbon of 1 meter. How much is left?','65 centimeters, because 100 − 35 = 65.'],
      ['A pencil goes from 3 to 15 on a ruler with centimeters. How long is it?','12 centimeters, because 15 − 3 = 12.'],
      ['Which unit fits best for an apple: milligrams, grams or kilograms?','Grams. An apple has about 150 to 200 of them.']
    ])
  }
];
