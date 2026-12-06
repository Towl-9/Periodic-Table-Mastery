const elements = [
  { num: 1, sym: "H", name: "Hydrogen", mass: "1.008", grp: 1, per: 1, cat: "nonmetal", block: "s" },
  { num: 2, sym: "He", name: "Helium", mass: "4.0026", grp: 18, per: 1, cat: "noble", block: "s" },
  { num: 3, sym: "Li", name: "Lithium", mass: "6.94", grp: 1, per: 2, cat: "alkali", block: "s" },
  { num: 4, sym: "Be", name: "Beryllium", mass: "9.0122", grp: 2, per: 2, cat: "alkaline", block: "s" },
  { num: 5, sym: "B", name: "Boron", mass: "10.81", grp: 13, per: 2, cat: "metalloid", block: "p" },
  { num: 6, sym: "C", name: "Carbon", mass: "12.011", grp: 14, per: 2, cat: "nonmetal", block: "p" },
  { num: 7, sym: "N", name: "Nitrogen", mass: "14.007", grp: 15, per: 2, cat: "nonmetal", block: "p" },
  { num: 8, sym: "O", name: "Oxygen", mass: "15.999", grp: 16, per: 2, cat: "nonmetal", block: "p" },
  { num: 9, sym: "F", name: "Fluorine", mass: "18.998", grp: 17, per: 2, cat: "halogen", block: "p" },
  { num: 10, sym: "Ne", name: "Neon", mass: "20.180", grp: 18, per: 2, cat: "noble", block: "p" },
  { num: 11, sym: "Na", name: "Sodium", mass: "22.990", grp: 1, per: 3, cat: "alkali", block: "s" },
  { num: 12, sym: "Mg", name: "Magnesium", mass: "24.305", grp: 2, per: 3, cat: "alkaline", block: "s" },
  { num: 13, sym: "Al", name: "Aluminum", mass: "26.982", grp: 13, per: 3, cat: "post-transition", block: "p" },
  { num: 14, sym: "Si", name: "Silicon", mass: "28.085", grp: 14, per: 3, cat: "metalloid", block: "p" },
  { num: 15, sym: "P", name: "Phosphorus", mass: "30.974", grp: 15, per: 3, cat: "nonmetal", block: "p" },
  { num: 16, sym: "S", name: "Sulfur", mass: "32.06", grp: 16, per: 3, cat: "nonmetal", block: "p" },
  { num: 17, sym: "Cl", name: "Chlorine", mass: "35.45", grp: 17, per: 3, cat: "halogen", block: "p" },
  { num: 18, sym: "Ar", name: "Argon", mass: "39.948", grp: 18, per: 3, cat: "noble", block: "p" },
  { num: 19, sym: "K", name: "Potassium", mass: "39.098", grp: 1, per: 4, cat: "alkali", block: "s" },
  { num: 20, sym: "Ca", name: "Calcium", mass: "40.078", grp: 2, per: 4, cat: "alkaline", block: "s" },
  { num: 21, sym: "Sc", name: "Scandium", mass: "44.956", grp: 3, per: 4, cat: "transition", block: "d" },
  { num: 22, sym: "Ti", name: "Titanium", mass: "47.867", grp: 4, per: 4, cat: "transition", block: "d" },
  { num: 23, sym: "V", name: "Vanadium", mass: "50.942", grp: 5, per: 4, cat: "transition", block: "d" },
  { num: 24, sym: "Cr", name: "Chromium", mass: "51.996", grp: 6, per: 4, cat: "transition", block: "d" },
  { num: 25, sym: "Mn", name: "Manganese", mass: "54.938", grp: 7, per: 4, cat: "transition", block: "d" },
  { num: 26, sym: "Fe", name: "Iron", mass: "55.845", grp: 8, per: 4, cat: "transition", block: "d" },
  { num: 27, sym: "Co", name: "Cobalt", mass: "58.933", grp: 9, per: 4, cat: "transition", block: "d" },
  { num: 28, sym: "Ni", name: "Nickel", mass: "58.693", grp: 10, per: 4, cat: "transition", block: "d" },
  { num: 29, sym: "Cu", name: "Copper", mass: "63.546", grp: 11, per: 4, cat: "transition", block: "d" },
  { num: 30, sym: "Zn", name: "Zinc", mass: "65.38", grp: 12, per: 4, cat: "transition", block: "d" },
  { num: 31, sym: "Ga", name: "Gallium", mass: "69.723", grp: 13, per: 4, cat: "post-transition", block: "p" },
  { num: 32, sym: "Ge", name: "Germanium", mass: "72.630", grp: 14, per: 4, cat: "metalloid", block: "p" },
  { num: 33, sym: "As", name: "Arsenic", mass: "74.922", grp: 15, per: 4, cat: "metalloid", block: "p" },
  { num: 34, sym: "Se", name: "Selenium", mass: "78.971", grp: 16, per: 4, cat: "nonmetal", block: "p" },
  { num: 35, sym: "Br", name: "Bromine", mass: "79.904", grp: 17, per: 4, cat: "halogen", block: "p" },
  { num: 36, sym: "Kr", name: "Krypton", mass: "83.798", grp: 18, per: 4, cat: "noble", block: "p" },
  { num: 37, sym: "Rb", name: "Rubidium", mass: "85.468", grp: 1, per: 5, cat: "alkali", block: "s" },
  { num: 38, sym: "Sr", name: "Strontium", mass: "87.62", grp: 2, per: 5, cat: "alkaline", block: "s" },
  { num: 39, sym: "Y", name: "Yttrium", mass: "88.906", grp: 3, per: 5, cat: "transition", block: "d" },
  { num: 40, sym: "Zr", name: "Zirconium", mass: "91.224", grp: 4, per: 5, cat: "transition", block: "d" },
  { num: 41, sym: "Nb", name: "Niobium", mass: "92.906", grp: 5, per: 5, cat: "transition", block: "d" },
  { num: 42, sym: "Mo", name: "Molybdenum", mass: "95.95", grp: 6, per: 5, cat: "transition", block: "d" },
  { num: 43, sym: "Tc", name: "Technetium", mass: "98", grp: 7, per: 5, cat: "transition", block: "d" },
  { num: 44, sym: "Ru", name: "Ruthenium", mass: "101.07", grp: 8, per: 5, cat: "transition", block: "d" },
  { num: 45, sym: "Rh", name: "Rhodium", mass: "102.91", grp: 9, per: 5, cat: "transition", block: "d" },
  { num: 46, sym: "Pd", name: "Palladium", mass: "106.42", grp: 10, per: 5, cat: "transition", block: "d" },
  { num: 47, sym: "Ag", name: "Silver", mass: "107.87", grp: 11, per: 5, cat: "transition", block: "d" },
  { num: 48, sym: "Cd", name: "Cadmium", mass: "112.41", grp: 12, per: 5, cat: "transition", block: "d" },
  { num: 49, sym: "In", name: "Indium", mass: "114.82", grp: 13, per: 5, cat: "post-transition", block: "p" },
  { num: 50, sym: "Sn", name: "Tin", mass: "118.71", grp: 14, per: 5, cat: "post-transition", block: "p" },
  { num: 51, sym: "Sb", name: "Antimony", mass: "121.76", grp: 15, per: 5, cat: "metalloid", block: "p" },
  { num: 52, sym: "Te", name: "Tellurium", mass: "127.60", grp: 16, per: 5, cat: "metalloid", block: "p" },
  { num: 53, sym: "I", name: "Iodine", mass: "126.90", grp: 17, per: 5, cat: "halogen", block: "p" },
  { num: 54, sym: "Xe", name: "Xenon", mass: "131.29", grp: 18, per: 5, cat: "noble", block: "p" },
  { num: 55, sym: "Cs", name: "Cesium", mass: "132.91", grp: 1, per: 6, cat: "alkali", block: "s" },
  { num: 56, sym: "Ba", name: "Barium", mass: "137.33", grp: 2, per: 6, cat: "alkaline", block: "s" },
  { num: "57-71", sym: "La-Lu", name: "Lanthanoids", mass: "138-175", grp: 3, per: 6, cat: "lanthanoid", block: "f" },
  { num: 72, sym: "Hf", name: "Hafnium", mass: "178.49", grp: 4, per: 6, cat: "transition", block: "d" },
  { num: 73, sym: "Ta", name: "Tantalum", mass: "180.95", grp: 5, per: 6, cat: "transition", block: "d" },
  { num: 74, sym: "W", name: "Tungsten", mass: "183.84", grp: 6, per: 6, cat: "transition", block: "d" },
  { num: 75, sym: "Re", name: "Rhenium", mass: "186.21", grp: 7, per: 6, cat: "transition", block: "d" },
  { num: 76, sym: "Os", name: "Osmium", mass: "190.23", grp: 8, per: 6, cat: "transition", block: "d" },
  { num: 77, sym: "Ir", name: "Iridium", mass: "192.22", grp: 9, per: 6, cat: "transition", block: "d" },
  { num: 78, sym: "Pt", name: "Platinum", mass: "195.08", grp: 10, per: 6, cat: "transition", block: "d" },
  { num: 79, sym: "Au", name: "Gold", mass: "196.97", grp: 11, per: 6, cat: "transition", block: "d" },
  { num: 80, sym: "Hg", name: "Mercury", mass: "200.59", grp: 12, per: 6, cat: "transition", block: "d" },
  { num: 81, sym: "Tl", name: "Thallium", mass: "204.38", grp: 13, per: 6, cat: "post-transition", block: "p" },
  { num: 82, sym: "Pb", name: "Lead", mass: "207.2", grp: 14, per: 6, cat: "post-transition", block: "p" },
  { num: 83, sym: "Bi", name: "Bismuth", mass: "208.98", grp: 15, per: 6, cat: "post-transition", block: "p" },
  { num: 84, sym: "Po", name: "Polonium", mass: "209", grp: 16, per: 6, cat: "post-transition", block: "p" },
  { num: 85, sym: "At", name: "Astatine", mass: "210", grp: 17, per: 6, cat: "halogen", block: "p" },
  { num: 86, sym: "Rn", name: "Radon", mass: "222", grp: 18, per: 6, cat: "noble", block: "p" },
  { num: 87, sym: "Fr", name: "Francium", mass: "223", grp: 1, per: 7, cat: "alkali", block: "s" },
  { num: 88, sym: "Ra", name: "Radium", mass: "226", grp: 2, per: 7, cat: "alkaline", block: "s" },
  { num: "89-103", sym: "Ac-Lr", name: "Actinoids", mass: "227-266", grp: 3, per: 7, cat: "actinoid", block: "f" },
  { num: 104, sym: "Rf", name: "Rutherfordium", mass: "267", grp: 4, per: 7, cat: "transition", block: "d" },
  { num: 105, sym: "Db", name: "Dubnium", mass: "268", grp: 5, per: 7, cat: "transition", block: "d" },
  { num: 106, sym: "Sg", name: "Seaborgium", mass: "269", grp: 6, per: 7, cat: "transition", block: "d" },
  { num: 107, sym: "Bh", name: "Bohrium", mass: "270", grp: 7, per: 7, cat: "transition", block: "d" },
  { num: 108, sym: "Hs", name: "Hassium", mass: "277", grp: 8, per: 7, cat: "transition", block: "d" },
  { num: 109, sym: "Mt", name: "Meitnerium", mass: "278", grp: 9, per: 7, cat: "transition", block: "d" },
  { num: 110, sym: "Ds", name: "Darmstadtium", mass: "281", grp: 10, per: 7, cat: "transition", block: "d" },
  { num: 111, sym: "Rg", name: "Roentgenium", mass: "282", grp: 11, per: 7, cat: "transition", block: "d" },
  { num: 112, sym: "Cn", name: "Copernicium", mass: "285", grp: 12, per: 7, cat: "transition", block: "d" },
  { num: 113, sym: "Nh", name: "Nihonium", mass: "286", grp: 13, per: 7, cat: "post-transition", block: "p" },
  { num: 114, sym: "Fl", name: "Flerovium", mass: "289", grp: 14, per: 7, cat: "post-transition", block: "p" },
  { num: 115, sym: "Mc", name: "Moscovium", mass: "290", grp: 15, per: 7, cat: "post-transition", block: "p" },
  { num: 116, sym: "Lv", name: "Livermorium", mass: "293", grp: 16, per: 7, cat: "post-transition", block: "p" },
  { num: 117, sym: "Ts", name: "Tennessine", mass: "294", grp: 17, per: 7, cat: "halogen", block: "p" },
  { num: 118, sym: "Og", name: "Oganesson", mass: "294", grp: 18, per: 7, cat: "noble", block: "p" }
];

const lanthanoids = [
  { num: 57, sym: "La", name: "Lanthanum", mass: "138.91", cat: "lanthanoid", block: "f" },
  { num: 58, sym: "Ce", name: "Cerium", mass: "140.12", cat: "lanthanoid", block: "f" },
  { num: 59, sym: "Pr", name: "Praseodymium", mass: "140.91", cat: "lanthanoid", block: "f" },
  { num: 60, sym: "Nd", name: "Neodymium", mass: "144.24", cat: "lanthanoid", block: "f" },
  { num: 61, sym: "Pm", name: "Promethium", mass: "145", cat: "lanthanoid", block: "f" },
  { num: 62, sym: "Sm", name: "Samarium", mass: "150.36", cat: "lanthanoid", block: "f" },
  { num: 63, sym: "Eu", name: "Europium", mass: "151.96", cat: "lanthanoid", block: "f" },
  { num: 64, sym: "Gd", name: "Gadolinium", mass: "157.25", cat: "lanthanoid", block: "f" },
  { num: 65, sym: "Tb", name: "Terbium", mass: "158.93", cat: "lanthanoid", block: "f" },
  { num: 66, sym: "Dy", name: "Dysprosium", mass: "162.50", cat: "lanthanoid", block: "f" },
  { num: 67, sym: "Ho", name: "Holmium", mass: "164.93", cat: "lanthanoid", block: "f" },
  { num: 68, sym: "Er", name: "Erbium", mass: "167.26", cat: "lanthanoid", block: "f" },
  { num: 69, sym: "Tm", name: "Thulium", mass: "168.93", cat: "lanthanoid", block: "f" },
  { num: 70, sym: "Yb", name: "Ytterbium", mass: "173.05", cat: "lanthanoid", block: "f" },
  { num: 71, sym: "Lu", name: "Lutetium", mass: "174.97", cat: "lanthanoid", block: "f" }
];

const actinoids = [
  { num: 89, sym: "Ac", name: "Actinium", mass: "227", cat: "actinoid", block: "f" },
  { num: 90, sym: "Th", name: "Thorium", mass: "232.04", cat: "actinoid", block: "f" },
  { num: 91, sym: "Pa", name: "Protactinium", mass: "231.04", cat: "actinoid", block: "f" },
  { num: 92, sym: "U", name: "Uranium", mass: "238.03", cat: "actinoid", block: "f" },
  { num: 93, sym: "Np", name: "Neptunium", mass: "237", cat: "actinoid", block: "f" },
  { num: 94, sym: "Pu", name: "Plutonium", mass: "244", cat: "actinoid", block: "f" },
  { num: 95, sym: "Am", name: "Americium", mass: "243", cat: "actinoid", block: "f" },
  { num: 96, sym: "Cm", name: "Curium", mass: "247", cat: "actinoid", block: "f" },
  { num: 97, sym: "Bk", name: "Berkelium", mass: "247", cat: "actinoid", block: "f" },
  { num: 98, sym: "Cf", name: "Californium", mass: "251", cat: "actinoid", block: "f" },
  { num: 99, sym: "Es", name: "Einsteinium", mass: "252", cat: "actinoid", block: "f" },
  { num: 100, sym: "Fm", name: "Fermium", mass: "257", cat: "actinoid", block: "f" },
  { num: 101, sym: "Md", name: "Mendelevium", mass: "258", cat: "actinoid", block: "f" },
  { num: 102, sym: "No", name: "Nobelium", mass: "259", cat: "actinoid", block: "f" },
  { num: 103, sym: "Lr", name: "Lawrencium", mass: "266", cat: "actinoid", block: "f" }
];

const state = {
  atomicNumber: true,
  symbol: true,
  name: true,
  mass: true,
  group: true,
  period: true,
  block: true,
  category: true,
  hoverReveal: false,
  zoom: 1,
  panX: 0,
  panY: 0,
  fitScale: 1
};

function createElementTile(el, col, row) {
  const tile = document.createElement("div");
  tile.className = `element-tile cat-${el.cat}`;
  if (col) tile.style.gridColumn = col;
  if (row) tile.style.gridRow = row;

  tile.innerHTML = `
    <span class="el-num">${el.num}</span>
    <span class="el-sym">${el.sym}</span>
    <span class="el-name">${el.name}</span>
    <span class="el-mass">${el.mass}</span>
    <span class="el-coords">
      <span class="el-grp">${el.grp ? `G${el.grp}` : ""}</span>
      <span class="el-per">${el.per ? `P${el.per}` : ""}</span>
    </span>
    <span class="el-block">${el.block ? `${el.block}-block` : ""}</span>
  `;

  return tile;
}

function renderTable() {
  const grid = document.getElementById("periodic-grid");
  if (!grid) return;
  grid.innerHTML = "";

  elements.forEach(el => {
    const tile = createElementTile(el, el.grp, el.per);
    grid.appendChild(tile);
  });
}

function renderFBlock() {
  const lanGrid = document.getElementById("lanthanoid-row");
  const actGrid = document.getElementById("actinoid-row");
  if (!lanGrid || !actGrid) return;

  lanGrid.innerHTML = "";
  actGrid.innerHTML = "";

  lanthanoids.forEach(el => {
    lanGrid.appendChild(createElementTile(el));
  });

  actinoids.forEach(el => {
    actGrid.appendChild(createElementTile(el));
  });
}

function applyDisplayClasses() {
  const container = document.querySelector(".periodic-table-section");
  if (!container) return;

  container.classList.toggle("hide-num", !state.atomicNumber);
  container.classList.toggle("hide-sym", !state.symbol);
  container.classList.toggle("hide-name", !state.name);
  container.classList.toggle("hide-mass", !state.mass);
  container.classList.toggle("show-grp", state.group);
  container.classList.toggle("show-per", state.period);
  container.classList.toggle("show-block", state.block);
  container.classList.toggle("hide-cat", !state.category);
  container.classList.toggle("mode-hover-reveal", state.hoverReveal);
}

document.addEventListener("DOMContentLoaded", () => {
  renderTable();
  renderFBlock();
  applyDisplayClasses();

  const propMap = {
    "chk-num": "atomicNumber",
    "chk-sym": "symbol",
    "chk-name": "name",
    "chk-mass": "mass",
    "chk-group": "group",
    "chk-period": "period",
    "chk-block": "block",
    "chk-cat": "category"
  };

  Object.entries(propMap).forEach(([id, prop]) => {
    const chk = document.getElementById(id);
    if (chk) {
      chk.checked = state[prop];
      chk.addEventListener("change", (e) => {
        state[prop] = e.target.checked;
        applyDisplayClasses();
        updateTableTransform();
      });
    }
  });

  const btnHideAll = document.getElementById("btn-hide-info");
  if (btnHideAll) {
    btnHideAll.addEventListener("click", () => {
      Object.values(propMap).forEach(prop => {
        state[prop] = false;
      });
      syncCheckboxes();
      applyDisplayClasses();
      updateTableTransform();
    });
  }

  const btnShowAll = document.getElementById("btn-show-info");
  if (btnShowAll) {
    btnShowAll.addEventListener("click", () => {
      Object.values(propMap).forEach(prop => {
        state[prop] = true;
      });
      syncCheckboxes();
      applyDisplayClasses();
      updateTableTransform();
    });
  }

  const btnHoverReveal = document.getElementById("btn-hover-reveal");
  if (btnHoverReveal) {
    btnHoverReveal.addEventListener("click", () => {
      state.hoverReveal = !state.hoverReveal;
      btnHoverReveal.classList.toggle("active-mode", state.hoverReveal);
      applyDisplayClasses();
    });
  }

  const viewport = document.getElementById("table-viewport");
  const stage = document.getElementById("table-stage");
  const btnZoomIn = document.getElementById("btn-zoom-in");
  const btnZoomOut = document.getElementById("btn-zoom-out");
  const btnZoomReset = document.getElementById("btn-zoom-reset");

  function updateTableTransform() {
    if (!viewport || !stage) return;

    const vpWidth = viewport.clientWidth;
    const stageW = stage.offsetWidth;
    const stageH = stage.offsetHeight;
    if (!vpWidth || !stageW || !stageH) return;

    state.fitScale = vpWidth / stageW;
    const baseHeight = Math.ceil(stageH * state.fitScale);
    viewport.style.height = `${baseHeight}px`;

    const totalScale = state.fitScale * state.zoom;
    const scaledW = stageW * totalScale;
    const scaledH = stageH * totalScale;

    if (scaledW <= vpWidth) {
      state.panX = (vpWidth - scaledW) / 2;
    } else {
      const minX = vpWidth - scaledW;
      state.panX = Math.min(0, Math.max(minX, state.panX));
    }

    if (scaledH <= baseHeight) {
      state.panY = (baseHeight - scaledH) / 2;
    } else {
      const minY = baseHeight - scaledH;
      state.panY = Math.min(0, Math.max(minY, state.panY));
    }

    stage.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${totalScale})`;

    if (btnZoomReset) {
      btnZoomReset.textContent = `Reset View (${Math.round(state.zoom * 100)}%)`;
    }
  }

  function applyZoom(newZoom, originX, originY) {
    if (!viewport || !stage) return;
    const clamped = Math.min(3.5, Math.max(0.5, newZoom));
    const oldScale = state.fitScale * state.zoom;
    const newScale = state.fitScale * clamped;

    const ox = originX !== undefined ? originX : viewport.clientWidth / 2;
    const oy = originY !== undefined ? originY : viewport.clientHeight / 2;

    state.panX = ox - ((ox - state.panX) / oldScale) * newScale;
    state.panY = oy - ((oy - state.panY) / oldScale) * newScale;
    state.zoom = clamped;
    updateTableTransform();
  }

  if (btnZoomIn) {
    btnZoomIn.addEventListener("click", () => applyZoom(state.zoom * 1.2));
  }

  if (btnZoomOut) {
    btnZoomOut.addEventListener("click", () => applyZoom(state.zoom / 1.2));
  }

  if (btnZoomReset) {
    btnZoomReset.addEventListener("click", () => {
      state.zoom = 1;
      state.panX = 0;
      state.panY = 0;
      updateTableTransform();
    });
  }

  if (viewport) {
    viewport.addEventListener("wheel", (e) => {
      e.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const ox = e.clientX - rect.left;
      const oy = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      applyZoom(state.zoom * factor, ox, oy);
    }, { passive: false });

    let isPointerDown = false;
    let startX = 0;
    let startY = 0;
    let startPanX = 0;
    let startPanY = 0;

    viewport.addEventListener("pointerdown", (e) => {
      isPointerDown = true;
      startX = e.clientX;
      startY = e.clientY;
      startPanX = state.panX;
      startPanY = state.panY;
      viewport.classList.add("is-dragging");
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener("pointermove", (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      state.panX = startPanX + dx;
      state.panY = startPanY + dy;
      updateTableTransform();
    });

    const endDrag = (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      viewport.classList.remove("is-dragging");
      if (viewport.hasPointerCapture(e.pointerId)) {
        viewport.releasePointerCapture(e.pointerId);
      }
    };

    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
  }

  window.addEventListener("resize", updateTableTransform);
  updateTableTransform();

  function syncCheckboxes() {
    Object.entries(propMap).forEach(([id, prop]) => {
      const chk = document.getElementById(id);
      if (chk) chk.checked = state[prop];
    });
  }
});
