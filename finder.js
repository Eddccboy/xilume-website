(function () {
  const roots = document.querySelectorAll("[data-product-finder]");
  if (!roots.length) return;

  const solutions = [
    {
      id: "canfd",
      hosts: ["usb", "mini-pcie"],
      target: "canfd",
      title: "USB ↔ Dual CAN FD",
      summary: "Two independent CAN / CAN FD channels for embedded and industrial systems.",
      href: "products/usb-dual-can-fd/",
      module: { name: "Mini PCIe Dual CAN FD Module", status: "In development", href: "products/mini-pcie-dual-can-fd/" },
      controller: { name: "USB to Dual CAN FD Controller IC", status: "Planned", href: "products/usb-dual-can-fd/#controller" }
    },
    {
      id: "canfd-rs485",
      hosts: ["usb", "mini-pcie"],
      target: "canfd-rs485",
      title: "USB ↔ Dual CAN FD + Dual RS-485",
      summary: "One internal interface for two CAN FD networks and two RS-485 buses.",
      href: "products/usb-canfd-rs485/",
      module: { name: "Mini PCIe CAN FD + RS-485 Module", status: "In development", href: "products/usb-canfd-rs485/#module" },
      controller: { name: "CAN FD + RS-485 Controller IC", status: "Planned", href: "products/usb-canfd-rs485/#controller" }
    },
    {
      id: "smbus",
      hosts: ["usb"],
      target: "smbus",
      title: "USB ↔ Smart Battery Data (SMBus)",
      summary: "Display battery level, voltage, temperature, capacity, cycle count, and status through USB.",
      href: "products/usb-smbus/",
      module: { name: "USB SMBus Battery Reader Module", status: "In development", href: "products/usb-smbus/#module" },
      controller: { name: "USB SMBus Controller IC", status: "In development", href: "products/usb-smbus/#controller" }
    }
  ];

  function resolveHref(root, href) {
    const prefix = root.dataset.pathPrefix || "";
    return prefix + href;
  }

  roots.forEach((root) => {
    const state = { host: root.dataset.defaultHost || "usb", target: root.dataset.defaultTarget || "canfd", format: root.dataset.defaultFormat || "both" };
    const requestedFormat = new URLSearchParams(window.location.search).get("format");
    if (["module", "controller", "both"].includes(requestedFormat)) state.format = requestedFormat;
    const result = root.querySelector("[data-finder-result]");

    function render() {
      root.querySelectorAll("[data-choice]").forEach((button) => {
        const group = button.dataset.group;
        button.setAttribute("aria-pressed", String(state[group] === button.dataset.choice));
      });

      const solution = solutions.find((item) => item.target === state.target && item.hosts.includes(state.host));
      if (!solution) {
        result.innerHTML = `<div class="result-path"><span class="path-node">${label(state.host)}</span><span class="path-line"></span><span class="path-node">${label(state.target)}</span></div><div class="result-content"><div class="result-top"><div><h3>No current match</h3><p>Choose another interface or contact sales for a custom integration.</p></div></div></div>`;
        return;
      }

      const formats = state.format === "both" ? ["module", "controller"] : [state.format];
      const options = formats.map((type) => {
        const item = solution[type];
        return `<a class="result-option" href="${resolveHref(root,item.href)}"><div><strong>${item.name}</strong><span>${type === "module" ? "Ready-to-integrate hardware" : "Programmed controller for your PCB"} · ${item.status}</span></div><b>→</b></a>`;
      }).join("");

      result.innerHTML = `<div class="result-path"><span class="path-node">${label(state.host)}</span><span class="path-line"></span><span class="path-node">${label(state.target)}</span></div><div class="result-content"><div class="result-top"><div><h3><a href="${resolveHref(root,solution.href)}">${solution.title}</a></h3><p>${solution.summary}</p></div><span class="status">Product family</span></div><div class="result-options">${options}</div></div>`;
    }

    function label(value) {
      return { usb:"USB", "mini-pcie":"Mini PCIe", canfd:"CAN FD", "canfd-rs485":"CAN FD + 485", smbus:"SMBus" }[value] || value;
    }

    root.querySelectorAll("[data-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        state[button.dataset.group] = button.dataset.choice;
        render();
      });
    });
    render();
  });
})();
