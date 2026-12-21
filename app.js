const DEFAULTS = [
  {
    id: '#first',
    width: 300,
    height: 140,
    padding: 20,
    borderY: 20,
    borderX: 10,
    marginLeft: 0,
    boxSizing: 'content-box'
  },
  {
    id: '#second',
    width: 190,
    height: 210,
    padding: 12,
    borderY: 20,
    borderX: 10,
    marginLeft: 255,
    boxSizing: 'content-box'
  },
  {
    id: '#third',
    width: 300,
    height: 140,
    padding: 14,
    borderY: 10,
    borderX: 10,
    marginLeft: 40,
    boxSizing: 'content-box'
  }
];

let boxes = DEFAULTS.map((item) => ({ ...item }));
let activeIndex = 0;

const byId = (id) => document.getElementById(id);
const boxEls = [byId('first'), byId('second'), byId('third')];
const wrapEls = Array.from(document.querySelectorAll('.margin-wrap'));
const tabEls = Array.from(document.querySelectorAll('.tab'));
const sizingBtns = Array.from(document.querySelectorAll('.seg-btn'));
const stageEl = byId('stage');

function getBoxMetrics(box) {
  const isBorderBox = box.boxSizing === 'border-box';
  const hPadBorder = box.padding * 2 + box.borderX * 2;
  const vPadBorder = box.padding * 2 + box.borderY * 2;

  const contentW = isBorderBox ? Math.max(0, box.width - hPadBorder) : box.width;
  const contentH = isBorderBox ? Math.max(0, box.height - vPadBorder) : box.height;
  const renderedW = isBorderBox ? box.width : box.width + hPadBorder;
  const renderedH = isBorderBox ? box.height : box.height + vPadBorder;

  return { contentW, contentH, renderedW, renderedH };
}

function applyAllBoxes() {
  boxes.forEach((box, index) => {
    const el = boxEls[index];
    const wrap = wrapEls[index];
    const metrics = getBoxMetrics(box);

    wrap.style.paddingLeft = `${box.marginLeft}px`;
    el.style.boxSizing = box.boxSizing;
    el.style.width = `${box.width}px`;
    el.style.height = `${box.height}px`;
    el.style.padding = `${box.padding}px`;
    el.style.borderWidth = `${box.borderY}px ${box.borderX}px`;
    el.classList.toggle('selected', index === activeIndex);

    document.getElementById(`dim-${index}`).textContent =
      `${metrics.renderedW} × ${metrics.renderedH} px`;
  });
}

function renderInspector() {
  const box = boxes[activeIndex];
  const m = getBoxMetrics(box);

  tabEls.forEach((tab, idx) => {
    const active = idx === activeIndex;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  sizingBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.sizing === box.boxSizing);
  });

  document.getElementById('ctrlWidth').value = box.width;
  document.getElementById('valWidth').textContent = `${box.width}px`;

  document.getElementById('ctrlHeight').value = box.height;
  document.getElementById('valHeight').textContent = `${box.height}px`;

  document.getElementById('ctrlPadding').value = box.padding;
  document.getElementById('valPadding').textContent = `${box.padding}px`;

  document.getElementById('ctrlBorderY').value = box.borderY;
  document.getElementById('valBorderY').textContent = `${box.borderY}px`;

  document.getElementById('ctrlBorderX').value = box.borderX;
  document.getElementById('valBorderX').textContent = `${box.borderX}px`;

  document.getElementById('ctrlMarginLeft').value = box.marginLeft;
  document.getElementById('valMarginLeft').textContent = `${box.marginLeft}px`;

  document.getElementById('renderedFootprint').textContent =
    `${m.renderedW} × ${m.renderedH} px`;
  document.getElementById('lblMargin').textContent = `${box.marginLeft}px`;
  document.getElementById('lblBorder').textContent = `${box.borderY}px ${box.borderX}px`;
  document.getElementById('lblPadding').textContent = `${box.padding}px`;
  document.getElementById('lblContent').textContent = `${m.contentW} × ${m.contentH} px`;

  document.getElementById('formulaText').textContent =
    box.boxSizing === 'content-box'
      ? `Width: ${box.width} + 2×${box.padding} (pad) + 2×${box.borderX} (border) = ${m.renderedW}px`
      : `border-box keeps total width at ${box.width}px (content shrinks to ${m.contentW}px)`;

  document.getElementById('cssOutput').textContent = [
    `${box.id} {`,
    `  box-sizing: ${box.boxSizing};`,
    `  width: ${box.width}px;`,
    `  height: ${box.height}px;`,
    `  padding: ${box.padding}px;`,
    `  border: solid #111317;`,
    `  border-width: ${box.borderY}px ${box.borderX}px;`,
    `  margin-left: ${box.marginLeft}px;`,
    `}`
  ].join('\n');
}

function update() {
  applyAllBoxes();
  renderInspector();
}

boxEls.forEach((el, index) => {
  el.addEventListener('click', () => {
    activeIndex = index;
    update();
  });
  el.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activeIndex = index;
      update();
    }
  });
});

tabEls.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeIndex = Number(tab.dataset.select);
    update();
  });
});

sizingBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    boxes[activeIndex].boxSizing = btn.dataset.sizing;
    update();
  });
});

const sliderMap = [
  ['ctrlWidth', 'width'],
  ['ctrlHeight', 'height'],
  ['ctrlPadding', 'padding'],
  ['ctrlBorderY', 'borderY'],
  ['ctrlBorderX', 'borderX'],
  ['ctrlMarginLeft', 'marginLeft']
];

sliderMap.forEach(([controlId, key]) => {
  document.getElementById(controlId).addEventListener('input', (event) => {
    boxes[activeIndex][key] = Number(event.target.value);
    update();
  });
});

document.getElementById('showLayers').addEventListener('change', (event) => {
  stageEl.classList.toggle('show-layers', event.target.checked);
});

document.getElementById('applyBorderBox').addEventListener('click', () => {
  const allBorderBox = boxes.every((b) => b.boxSizing === 'border-box');
  const next = allBorderBox ? 'content-box' : 'border-box';
  boxes.forEach((b) => {
    b.boxSizing = next;
  });
  document.getElementById('applyBorderBox').textContent =
    next === 'border-box' ? 'All content-box' : 'All border-box';
  update();
});

document.getElementById('resetAll').addEventListener('click', () => {
  boxes = DEFAULTS.map((item) => ({ ...item }));
  document.getElementById('applyBorderBox').textContent = 'All border-box';
  update();
});

document.getElementById('copyCss').addEventListener('click', async () => {
  const btn = document.getElementById('copyCss');
  const text = document.getElementById('cssOutput').textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = 'Copied!';
  } catch {
    btn.textContent = 'Select & copy';
  }
  setTimeout(() => {
    btn.textContent = 'Copy CSS';
  }, 1400);
});

stageEl.classList.add('show-layers');
update();
