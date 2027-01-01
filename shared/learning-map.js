// Shows the courses that lead to the course on this page.
function setUpLearningMap(course) {
  const root = document.documentElement;
  const opener = document.getElementById('learning-map');
  const dialog = document.getElementById('map-dialog');
  const title = dialog.querySelector('#map-title');
  const summary = dialog.querySelector('#map-summary');
  const viewport = dialog.querySelector('#map-viewport');
  const board = viewport.querySelector('.map-world');
  const wires = board.querySelector('.map-wires g');
  const nodeList = board.querySelector('.map-nodes');

  // Boxes are 16 by 8 units. Arrows run along every fourth unit.
  const unit = 10;
  const card = { width: 16 * unit, height: 8 * unit };
  const lane = 4 * unit;
  const sidePorts = card.width / lane / 2 - 1;

  let openCount = 0;
  let zoom = 1;
  let drag;
  let suppressClick = false;

  // The goal and everything it needs, placed in rows from first to last.
  function buildRows(goal, split) {
    const included = new Map();
    (function include(name) {
      if (included.has(name)) return;
      included.set(name, { name, real: true, above: [], below: [], next: [] });
      courses[name].prerequisites.forEach(include);
    })(goal);
    const items = [...included.values()];
    for (const item of items) {
      item.source = item;
      for (const name of courses[item.name].prerequisites) included.get(name).next.push(item);
    }

    // A course sits just above the first one that needs it.
    const stepsBelow = item => Math.max(0, ...item.next.map(next => stepsBelow(next) + 1));
    const last = Math.max(...items.map(stepsBelow));
    const rows = Array.from({ length: last + 1 }, () => ({ items: [] }));
    for (const item of items) {
      item.row = last - stepsBelow(item);
      rows[item.row].items.push(item);
    }

    // A wire that crosses a row takes a place in it, so it never runs behind a course. A course has one
    // wire for all its arrows, or one for each if they are split.
    const link = (from, to) => { from.below.push(to); to.above.push(from); };
    for (const item of items) {
      for (const targets of split ? item.next.map(next => [next]) : [item.next]) {
        let from = item;
        const last = Math.max(...targets.map(next => next.row));
        for (let row = item.row + 1; row <= last; row++) {
          for (const next of targets) if (next.row === row) link(from, next);
          if (row === last) break;
          const wire = { source: item, above: [], below: [] };
          rows[row].items.push(wire);
          link(from, wire);
          from = wire;
        }
      }
    }
    return rows;
  }

  // Lines cross between two rows when their ends are in the opposite order. Lines from the same course may
  // cross, but it still looks better if they don't.
  function crossingsBelow({ items }) {
    const links = items.flatMap(from => from.below.map(to => [from.index, to.index, from.source]));
    let total = 0;
    links.forEach(([a, b, source], i) => {
      for (const [c, d, other] of links.slice(i + 1)) {
        if ((a - c) * (b - d) < 0) total += source === other ? .01 : 1;
      }
    });
    return total;
  }

  const countCrossings = rows => rows.reduce((sum, row) => sum + crossingsBelow(row), 0);
  const number = ({ items }) => items.forEach((item, index) => { item.index = index; });

  // Move each item to the place in its row with the fewest crossings, until nothing improves.
  function untangle(rows) {
    for (let improved = true; improved;) {
      improved = false;
      rows.forEach((row, index) => {
        const crossings = () => (index ? crossingsBelow(rows[index - 1]) : 0) + crossingsBelow(row);
        for (const item of [...row.items]) {
          let best = row.items;
          let fewest = crossings();
          const others = best.filter(other => other !== item);
          for (let place = 0; place <= others.length && fewest; place++) {
            row.items = others.toSpliced(place, 0, item);
            number(row);
            const next = crossings();
            if (next < fewest) { fewest = next; best = row.items; improved = true; }
          }
          row.items = best;
          number(row);
        }
      });
    }
  }

  // Try different starting orders, always the same ones, and keep the one with the fewest crossings.
  function orderRows(rows, tries, seed = 1) {
    const random = () => (seed = seed * 48271 % 2147483647) / 2147483647;
    const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
    let fewest = Infinity;
    let best;
    for (let attempt = 0; attempt < tries && fewest; attempt++) {
      for (const row of rows) {
        if (attempt) row.items = row.items.map(item => [random(), item]).sort(([a], [b]) => a - b).map(([, item]) => item);
        number(row);
      }
      for (let sweep = 0; sweep < 8; sweep++) {
        const side = sweep % 2 ? 'below' : 'above';
        for (const row of sweep % 2 ? rows.toReversed() : rows) {
          const wanted = new Map(row.items.map(item => [item,
            item[side].length ? mean(item[side].map(other => other.index)) : item.index]));
          row.items.sort((a, b) => wanted.get(a) - wanted.get(b));
          number(row);
        }
      }
      untangle(rows);
      const crossings = countCrossings(rows);
      if (crossings >= fewest) continue;
      fewest = crossings;
      best = rows.map(row => [...row.items]);
    }
    rows.forEach((row, index) => { row.items = best[index]; });
    return fewest;
  }

  // Join neighboring wires that come from the same place, so a line splits as late as it can.
  function joinWires(rows) {
    for (const row of rows) {
      row.items = row.items.filter((wire, index, items) => {
        const joined = items.slice(0, index).findLast(item => !item.joined);
        if (wire.real || !joined || joined.real || joined.above[0] !== wire.above[0]) return true;
        wire.joined = true;
        const [from] = wire.above;
        from.below = from.below.filter(to => to !== wire);
        for (const to of wire.below) to.above[to.above.indexOf(wire)] = joined;
        joined.below.push(...wire.below);
        return false;
      });
    }
  }

  // One line per course is the simplest drawing. If those cross, let the lines split earlier.
  function arrange(goal, seed) {
    const rows = buildRows(goal);
    const crossings = orderRows(rows, 20, seed);
    if (!crossings) return { rows, crossings };
    const split = buildRows(goal, true);
    const splitCrossings = orderRows(split, 50, seed);
    if (splitCrossings >= crossings) return { rows, crossings };
    joinWires(split);
    return { rows: split, crossings: splitCrossings };
  }

  // The map is a grid of columns with a gutter on each side. Odd slots are columns, which hold one
  // course or one wire. Even slots are gutters, which hold any number of wires side by side.
  function assignSlots(rows, columns) {
    const slots = 2 * columns + 1;
    const cost = (item, slot) => [...item.above, ...item.below].reduce((sum, other) => {
      if (other.slot === undefined || other.slot === slot) return sum;
      return sum + (item.real || other.real ? 1 : 2) * (Math.abs(slot - other.slot) + 1);
    }, Math.abs(slot - columns) / 100);

    // The cheapest slots for a row, keeping its items in order.
    function placeRow(items) {
      let best = Array.from({ length: slots }, () => ({ cost: 0, path: [] }));
      items.forEach((item, index) => {
        const next = [];
        for (let slot = 0; slot < slots; slot++) {
          let choice = { cost: Infinity };
          if (!item.real || slot % 2) {
            const lastSlot = index ? slot - slot % 2 : 0;
            for (let before = 0; before <= lastSlot; before++) {
              if (best[before].cost < choice.cost) choice = best[before];
            }
          }
          next.push({ cost: choice.cost + cost(item, slot), path: [...choice.path ?? [], slot] });
        }
        best = next;
      });
      const { path } = best.reduce((a, b) => (b.cost < a.cost ? b : a));
      items.forEach((item, index) => { item.slot = path[index]; });
    }

    for (let sweep = 0; sweep < 30; sweep++) {
      for (const { items } of sweep % 2 ? rows : rows.toReversed()) placeRow(items);
    }
  }

  // Give each vertical run of wire in a gutter its own lane, keeping the runs in order.
  function assignLanes(rows, slot) {
    const runs = [];
    rows.forEach(({ items }, row) => items.forEach((item, index) => {
      if (item.slot !== slot) return;
      const [from] = item.above;
      item.run = from.slot === slot && from.run.last < row ? from.run : { first: row, lane: 0, places: new Map() };
      if (item.run.first === row) runs.push(item.run);
      item.run.last = row;
      item.run.places.set(row, index);
    }));
    for (let pass = 0; pass < runs.length; pass++) {
      runs.forEach((a, i) => runs.slice(i + 1).forEach(b => {
        // Runs that only follow each other still need different lanes, or they would look joined.
        if (b.first > a.last + 1) return;
        const shared = b.first <= a.last;
        const [left, right] = shared && b.places.get(b.first) < a.places.get(b.first) ? [b, a] : [a, b];
        if (shared ? right.lane <= left.lane : right.lane === left.lane) right.lane = left.lane + 1;
      }));
    }
    return Math.max(0, ...runs.map(run => run.lane + 1));
  }

  // Turn slots into positions, with every line and edge on the grid.
  function assignPositions(rows, columns) {
    let x = 0;
    for (let slot = 0; slot <= 2 * columns; slot++) {
      const left = x;
      if (slot % 2) x += card.width;
      else x += (assignLanes(rows, slot) + 1) * lane;
      for (const { items } of rows) {
        for (const item of items) {
          if (item.slot === slot) item.x = slot % 2 ? left + card.width / 2 : left + (item.run.lane + 1) * lane;
        }
      }
    }
    return x;
  }

  // Lines into the same course become one arrow. They can all meet right above its middle, or come down side
  // by side, in the order they come from, and merge just before the box. Side by side, they share a port only
  // when there are too many. Returns the ways to do that, best looking first.
  function portOptions(to) {
    const sources = to.above.toSorted((a, b) => a.x - b.x);
    if (!to.real) return [new Map([[sources[0], to.x]])];
    const sides = 2 * sidePorts + 1;
    const shared = Math.max(0, sources.length - sides);
    let options = [[]];
    for (const _ of sources) {
      options = options.flatMap(ports => Array.from({ length: sides }, (_, index) => [...ports, index - sidePorts]))
        .filter(ports => ports.length < 2 || ports.at(-1) >= ports.at(-2));
    }
    // A line from straight above stays straight, and the others arrive on the side they come from.
    const looks = ports => ports.reduce((sum, port, index) =>
      sum + Math.abs(port - Math.sign(sources[index].x - to.x)) + (sources[index].x === to.x && port ? 2 : 0), 0);
    const apart = options.filter(ports => ports.length - new Set(ports).size === shared)
      .sort((a, b) => looks(a) - looks(b));
    return [sources.map(() => 0), ...apart]
      .map(ports => new Map(sources.map((from, index) => [from, to.x + ports[index] * lane])));
  }

  // Order the horizontal lines between two rows so that they cross as little as possible. Returns the number
  // of lines and the cost of the crossings.
  function assignTracks({ items }) {
    const all = items.filter(item => item.below.length).map(from => {
      const ends = from.below.map(to => to.ports.get(from));
      from.net = { x: from.x, ends, left: Math.min(from.x, ...ends), right: Math.max(from.x, ...ends), track: 0 };
      return from.net;
    });
    const nets = all.filter(net => net.left < net.right);
    const straight = all.filter(net => net.left === net.right);
    const within = (x, net) => x >= net.left && x <= net.right;
    // Lines may only join when the lower one leads nowhere else, so the join can't be misread.
    const costOfEnd = (x, lower) => (!within(x, lower) ? 0 : !lower.ends.includes(x) ? 1 : lower.ends.length > 1 ? 1000 : 0);
    // Lines that lead only to the same course can meet head-on, at the same height.
    const meet = (a, b) => a.ends.length === 1 && b.ends.length === 1 && a.ends[0] === b.ends[0]
      && (a.right === b.left || b.right === a.left);
    const cost = (upper, lower) => (upper.ends.includes(lower.x) ? 1000 : within(lower.x, upper) ? 1 : 0)
      + upper.ends.reduce((sum, x) => sum + costOfEnd(x, lower), 0);
    const total = order => order.reduce((sum, upper, index) =>
      sum + order.slice(index + 1).reduce((part, lower) => part + cost(upper, lower), 0), 0);

    let order = nets;
    for (let improved = true; improved;) {
      improved = false;
      for (const net of nets) {
        const others = order.filter(other => other !== net);
        for (let index = 0; index <= others.length; index++) {
          const next = others.toSpliced(index, 0, net);
          if (total(next) < total(order)) { order = next; improved = true; }
        }
      }
    }
    order.forEach((net, index) => {
      const above = order.slice(0, index).filter(other =>
        other.left <= net.right && net.left <= other.right && !meet(other, net));
      net.track = Math.max(0, ...above.map(other => other.track)) + 1;
    });
    return {
      tracks: Math.max(0, ...nets.map(net => net.track)),
      cost: total(order) + straight.reduce((sum, { x }) =>
        sum + nets.reduce((part, net) => part + costOfEnd(x, net), 0), 0),
    };
  }

  // Place the lines from one row to the next, using other ports if that saves a crossing.
  function route(row) {
    const targets = [...new Set(row.items.flatMap(item => item.below))].map(to => ({ to, options: portOptions(to) }));
    for (const { to, options } of targets) [to.ports] = options;
    let best = assignTracks(row).cost;
    for (const { to, options } of targets) {
      for (const ports of options) {
        if (!best) break;
        const before = to.ports;
        to.ports = ports;
        const { cost } = assignTracks(row);
        // A line on its own only leaves the middle if it would be misread there, not to save a crossing.
        if (cost + (to.above.length > 1 ? 0 : 999) < best) best = cost;
        else to.ports = before;
      }
    }
    // Lines that come down beside the middle need one more track to reach it.
    for (const { to } of targets) to.merges = [...to.ports.values()].some(port => port !== to.x);
    const { tracks, cost } = assignTracks(row);
    return { tracks: tracks + targets.some(({ to }) => to.merges), cost };
  }

  function layOutWith(goal, seed) {
    const { rows, crossings } = arrange(goal, seed);
    const columns = Math.max(...rows.map(({ items }) => items.filter(item => item.real).length));
    assignSlots(rows, columns);
    const width = assignPositions(rows, columns);
    const items = rows.flatMap(row => row.items);
    let y = lane;
    let total = 0;
    for (const row of rows) {
      for (const item of row.items) {
        item.top = y;
        item.bottom = y + card.height;
      }
      const { tracks, cost } = route(row);
      total += cost;
      y += card.height + (tracks + 1) * lane;
    }
    return { items, width, height: rows.at(-1).items[0].bottom + lane, crossings, cost: total };
  }

  // Some arrangements only look good on paper. If lines end up touching or crossing more than they need to,
  // try a few others and keep the clearest.
  function layOut(goal) {
    let best;
    for (let seed = 1; seed <= 6; seed++) {
      const map = layOutWith(goal, seed);
      if (!best || map.cost < best.cost) best = map;
      if (best.cost <= Math.ceil(best.crossings)) break;
    }
    return best;
  }

  function drawWires(from) {
    const shape = (name, attributes) => {
      const result = document.createElementNS(wires.namespaceURI, name);
      for (const [key, value] of Object.entries(attributes)) result.setAttribute(key, value);
      return result;
    };
    if (!from.net) return [];
    const { x, ends, left, right, track } = from.net;
    const y = from.bottom + track * lane;
    const line = d => shape('path', { d });
    const arrow = d => shape('path', { d, class: 'map-arrow' });
    // An arrowhead marks where a line joins another, so the join can't be read backwards.
    const paths = from.below.flatMap((to, index) => {
      const port = ends[index];
      const start = `M${x} ${from.bottom}${port === x ? '' : `V${y}H${port}`}`;
      if (!to.real) return [line(`${start}V${to.bottom}`)];
      const joins = to.above.some(other =>
        other !== from && to.ports.get(other) === port && other.net.track <= track);
      const before = joins ? [arrow(start)] : [];
      const rest = joins ? `M${port} ${y}` : start;
      if (!to.merges || port === to.x) return [...before, arrow(`${rest}V${to.top}`)];
      const mergeY = to.top - lane;
      if (to.above.length === 1) return [arrow(`${rest}V${mergeY}H${to.x}V${to.top}`)];
      return [...before, arrow(`${rest}V${mergeY}H${to.x}`), arrow(`M${to.x} ${mergeY}V${to.top}`)];
    });
    // A dot marks where a line splits, to tell it apart from two lines crossing.
    const dots = [...new Set([x, ...ends])]
      .filter(at => (at === x) + ends.includes(at) + (at > left) + (at < right) > 2)
      .map(at => shape('circle', { cx: at, cy: y, r: 3 }));
    return [...paths, ...dots];
  }

  function drawMap(goal) {
    const map = layOut(goal);
    board.style.width = `${map.width}px`;
    board.style.height = `${map.height}px`;
    wires.replaceChildren(...map.items.flatMap(drawWires));
    nodeList.replaceChildren(...map.items.filter(item => item.real).map(item => {
      const node = element('li', 'map-node');
      Object.assign(node.style, { left: `${item.x - card.width / 2}px`, top: `${item.top}px`,
        width: `${card.width}px`, height: `${card.height}px` });
      const isGoal = item.name === goal;
      const box = element(isGoal ? 'span' : 'a', 'map-course', item.name);
      if (isGoal) {
        node.classList.add('map-goal');
        box.setAttribute('aria-current', 'true');
      } else {
        box.href = courseUrl(item.name);
      }
      node.append(box);
      return node;
    }));
    return map;
  }

  dialog.querySelector('#map-icon').append(courseIcon(course));
  title.textContent = `Path to ${course}`;

  function showMap() {
    const map = drawMap(course);
    const before = map.items.filter(item => item.real).length - 1;
    summary.textContent = before
      ? `${before} ${before === 1 ? 'course comes' : 'courses come'} first. Select one to open its page.`
      : 'You can start here. No earlier course needed.';
    zoom = Math.max(.75, Math.min(1, viewport.clientWidth / map.width, viewport.clientHeight / map.height));
    board.style.zoom = zoom;
    // A tall map opens at this page's course, with its prerequisites above.
    const goal = map.items.find(item => item.name === course);
    viewport.scrollTo(goal.x * zoom - viewport.clientWidth / 2, map.height * zoom);
    viewport.focus({ preventScroll: true });
    updateDragState();
  }

  function openMap() {
    opener.focus({ preventScroll: true });
    openCount++;
    if (!root.classList.contains('map-modal-active')) {
      // Keep the page in place without clipping the modal at the scrollbar gutter.
      const gutter = window.innerWidth - root.getBoundingClientRect().width;
      root.style.setProperty('--map-page-gutter', `${gutter}px`);
      root.classList.add('map-modal-active');
    }
    if (!dialog.open) dialog.showModal();
    showMap();
  }

  dialog.addEventListener('close', async () => {
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    const closedCount = openCount;
    await Promise.allSettled(dialog.getAnimations().map(animation => animation.finished));
    if (dialog.open || closedCount !== openCount) return;
    root.classList.remove('map-modal-active');
    root.style.removeProperty('--map-page-gutter');
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    event.preventDefault();
    dialog.close();
  });
  opener.addEventListener('click', openMap);
  // A link to #learning-map opens the map.
  if (location.hash === '#learning-map') openMap();

  function updateDragState() {
    viewport.classList.toggle('can-drag',
      viewport.scrollWidth > viewport.clientWidth || viewport.scrollHeight > viewport.clientHeight);
  }

  new ResizeObserver(updateDragState).observe(viewport);

  function zoomAt(next, x, y) {
    next = Math.max(.3, Math.min(1.8, next));
    if (next === zoom || drag) return;
    const before = board.getBoundingClientRect();
    const ratio = next / zoom;
    board.style.zoom = next;
    zoom = next;
    const after = board.getBoundingClientRect();
    viewport.scrollBy(after.left + (x - before.left) * ratio - x,
      after.top + (y - before.top) * ratio - y);
    updateDragState();
  }

  function zoomBy(factor) {
    const box = viewport.getBoundingClientRect();
    zoomAt(zoom * factor, box.left + box.width / 2, box.top + box.height / 2);
  }

  viewport.addEventListener('wheel', event => {
    if (!event.deltaY || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? viewport.clientHeight : 1;
    zoomAt(zoom * Math.exp(-event.deltaY * unit / 600), event.clientX, event.clientY);
  }, { passive: false });

  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport || event.ctrlKey || event.metaKey) return;
    const factor = event.key === '-' ? 1 / 1.2 : event.key === '+' || event.key === '=' ? 1.2 : 1;
    if (factor === 1) return;
    event.preventDefault();
    zoomBy(factor);
  });
  dialog.querySelector('#zoom-in').addEventListener('click', () => zoomBy(1.2));
  dialog.querySelector('#zoom-out').addEventListener('click', () => zoomBy(1 / 1.2));

  viewport.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || !viewport.classList.contains('can-drag')) return;
    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: viewport.scrollLeft, top: viewport.scrollTop, moved: false,
    };
  });

  window.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      drag.moved = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add('is-dragging');
      window.getSelection()?.removeAllRanges();
    }
    event.preventDefault();
    viewport.scrollTo(drag.left - dx, drag.top - dy);
  });

  function finishDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    suppressClick = drag.moved;
    drag = undefined;
    viewport.classList.remove('is-dragging');
  }

  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);
  viewport.addEventListener('lostpointercapture', finishDrag);
  viewport.addEventListener('dragstart', event => {
    if (drag) event.preventDefault();
  });
  viewport.addEventListener('click', event => {
    if (suppressClick && event.detail !== 0) {
      event.preventDefault();
      suppressClick = false;
    }
  }, true);
}
