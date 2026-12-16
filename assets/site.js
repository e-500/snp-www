const menuButton = document.querySelector(".toggle");
const menu = document.getElementById("menu");
menuButton.hidden = false;
document.querySelector("header").classList.add("enhanced");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) setMenu(false);
});

// Confirmed relay pairs from the ready and full_scale_end snapshots, dynamic-exact-23.
const edges = {
  base: [
    [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [1, 11],
    [10, 11], [2, 12], [11, 12], [3, 13], [12, 13], [4, 14], [13, 14], [5, 15], [14, 15], [6, 16],
    [15, 16], [7, 17], [16, 17], [8, 18], [17, 18], [9, 19], [18, 19], [10, 20], [19, 20], [11, 21],
    [20, 21], [12, 22], [21, 22], [13, 23], [22, 23], [14, 24], [23, 24], [15, 25], [24, 25], [16, 26],
    [25, 26], [17, 27], [26, 27], [18, 28], [27, 28], [19, 29], [28, 29], [20, 30], [29, 30], [21, 31],
    [30, 31], [22, 32], [31, 32], [23, 33], [32, 33], [24, 34], [33, 34], [25, 35], [34, 35], [26, 36],
    [35, 36], [27, 37], [36, 37], [28, 38], [37, 38], [29, 39], [38, 39], [30, 40], [39, 40], [31, 41],
    [40, 41], [32, 42], [41, 42], [33, 43], [42, 43], [34, 44], [43, 44], [35, 45], [44, 45], [36, 46],
    [45, 46], [37, 47], [46, 47], [38, 48], [47, 48], [39, 49], [48, 49], [40, 50], [49, 50], [41, 51],
    [50, 51], [42, 52], [51, 52], [43, 53], [52, 53], [44, 54], [53, 54], [45, 55], [54, 55], [46, 56],
    [55, 56], [47, 57], [56, 57], [48, 58], [57, 58], [49, 59], [58, 59], [50, 60], [59, 60], [51, 61],
    [60, 61], [52, 62], [61, 62], [53, 63], [62, 63], [54, 64], [63, 64], [55, 65], [64, 65], [56, 66],
    [65, 66], [57, 67], [66, 67], [58, 68], [67, 68], [59, 69], [68, 69], [60, 70], [69, 70], [61, 71],
    [70, 71], [62, 72], [71, 72], [63, 73], [72, 73], [64, 74], [73, 74], [65, 75], [74, 75], [66, 76],
    [75, 76], [67, 77], [76, 77], [68, 78], [77, 78], [69, 79], [78, 79], [70, 80], [79, 80], [71, 81],
    [80, 81], [72, 82], [81, 82], [73, 83], [82, 83], [74, 84], [83, 84], [75, 85], [84, 85], [76, 86],
    [85, 86], [77, 87], [86, 87], [78, 88], [87, 88], [79, 89], [88, 89], [80, 90], [89, 90], [1, 91],
    [81, 91], [90, 91], [2, 92], [82, 92], [91, 92], [3, 93], [83, 93], [92, 93], [4, 94], [84, 94],
    [93, 94], [5, 95], [85, 95], [94, 95], [6, 96], [86, 96], [95, 96], [7, 97], [87, 97], [96, 97],
    [8, 98], [88, 98], [97, 98], [9, 99], [89, 99], [98, 99], [1, 100], [10, 100], [90, 100], [99, 100]
  ],
  removed: [
    [20, 26], [10, 32], [2, 34], [29, 36], [30, 37], [6, 38], [3, 39], [2, 40], [16, 41], [30, 43],
    [6, 48], [3, 49], [9, 49], [13, 50], [24, 51], [21, 52], [27, 53], [29, 53], [16, 54], [7, 55],
    [20, 56], [23, 56], [19, 57], [15, 58], [45, 58], [25, 59], [52, 60], [19, 62], [8, 63], [9, 65],
    [32, 65], [42, 67], [34, 69], [62, 69], [14, 71], [21, 71], [47, 74], [70, 74], [14, 75], [15, 75],
    [60, 76], [28, 78], [54, 78], [5, 79], [11, 79], [17, 80], [18, 80], [13, 82], [66, 82], [11, 85],
    [22, 85], [1, 86], [42, 86], [4, 87], [26, 89], [36, 90], [18, 92], [22, 92], [10, 93], [77, 93],
    [1, 94], [35, 94], [51, 95], [47, 96], [83, 96], [40, 97], [70, 97], [33, 98], [57, 98], [12, 99],
    [27, 99], [8, 100], [41, 100]
  ],
  added: [
    [3, 9], [5, 11], [7, 11], [6, 14], [13, 21], [13, 22], [2, 29], [17, 31], [1, 32], [28, 33],
    [6, 37], [31, 38], [10, 40], [10, 41], [35, 41], [18, 47], [18, 48], [45, 49], [47, 49], [24, 50],
    [26, 52], [30, 52], [26, 54], [51, 55], [40, 56], [14, 57], [54, 57], [53, 58], [16, 59], [17, 60],
    [5, 65], [38, 66], [20, 67], [29, 70], [8, 71], [12, 71], [15, 72], [30, 72], [25, 73], [42, 75],
    [65, 78], [43, 79], [62, 79], [4, 80], [24, 80], [27, 81], [35, 81], [23, 83], [51, 83], [16, 84],
    [9, 86], [28, 86], [19, 87], [27, 87], [2, 88], [64, 88], [19, 90], [64, 90], [4, 91], [36, 92],
    [76, 93], [15, 96], [32, 96], [1, 97], [36, 97], [33, 99], [53, 100], [60, 100]
  ],
  kept: [
    [7, 45], [39, 76], [25, 89]
  ],
};

const graph = document.getElementById("topology");
const chart = graph.querySelector("canvas");
const context = chart.getContext("2d");
const controls = document.querySelector(".modes");
const phase = document.getElementById("phase");
const views = {
  before: { label: "Inizio · 276 collegamenti", groups: ["base", "removed", "kept"] },
  after: { label: "Fine · 271 collegamenti", groups: ["base", "added", "kept"] },
  both: { label: "Inizio e fine", groups: ["base", "removed", "added", "kept"] }
};
const colors = { base: "#849eba", removed: "#ffbe74", added: "#51efda", kept: "#ffffff" };

// Fixed positions let the viewer compare the same ten rows of relays across snapshots.
const nodes = Array.from({ length: 100 }, (_, i) => ({
  x: 54 + (i % 10) * 79 + Math.cos(i * 5) * 11,
  y: 38 + Math.floor(i / 10) * 56 + Math.sin(i * 7) * 10
}));

function showTopology(mode) {
  const view = views[mode];
  phase.textContent = view.label;
  for (const button of controls.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(mode === button.dataset.mode));
  }
  context.clearRect(0, 0, chart.width, chart.height);
  for (const [group, pairs] of Object.entries(edges)) {
    const visible = view.groups.includes(group);
    graph.querySelector("." + group).hidden = !visible;
    if (!visible) continue;
    context.strokeStyle = colors[group];
    context.globalAlpha = group === "base" ? 0.55 : 0.85;
    context.lineWidth = group === "kept" ? 4 : 2;
    context.setLineDash(group === "removed" ? [8, 8] : []);
    context.beginPath();
    for (const [start, end] of pairs) {
      const a = nodes[start - 1];
      const b = nodes[end - 1];
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
    }
    context.stroke();
  }
  context.setLineDash([]);
  context.globalAlpha = 1;
  context.fillStyle = "#d9fffa";
  context.lineWidth = 3;
  context.strokeStyle = "#0c2439";
  for (const node of nodes) {
    context.beginPath();
    context.arc(node.x, node.y, 7, 0, Math.PI * 2);
    context.fill();
    context.stroke();
  }
}

if (context) {
  graph.hidden = false;
  controls.hidden = false;
  for (const button of controls.querySelectorAll("button")) {
    button.addEventListener("click", () => showTopology(button.dataset.mode));
  }
  showTopology("both");
}
