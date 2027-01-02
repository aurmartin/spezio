const DELIVERY_DELAY = 450;

const onceVisible = (element, options, callback) => {
  new IntersectionObserver(([{ isIntersecting }], observer) => {
    if (!isIntersecting) return;

    callback();
    observer.disconnect();
  }, options).observe(element);
};

const phones = document.querySelector(".hero .phones");
onceVisible(phones, { threshold: 0.2 }, () => phones.classList.add("seen"));

for (const mark of document.querySelectorAll("main mark")) {
  if (mark.getBoundingClientRect().top < innerHeight) continue;

  mark.classList.add("waiting");
  onceVisible(mark, { rootMargin: "0px 0px -15% 0px", threshold: 1 }, () => mark.classList.replace("waiting", "drawn"));
}

const demo = document.querySelector(".demo");
const network = demo.querySelector(".network");
const addButton = demo.querySelector(".add");
const status = demo.querySelector(".status");
const texts = JSON.parse(demo.dataset.texts);

const findPhone = (selector) => {
  const phone = demo.querySelector(selector);
  const balance = phone.querySelector(".balance");
  const rows = [...phone.querySelectorAll(".added")].reverse();

  return {
    rows,
    label: balance.querySelector("span"),
    amount: balance.querySelector("b"),
    balances: JSON.parse(balance.dataset.balances),
    added: rows.filter((row) => !row.hidden).length,
  };
};

const emma = findPhone(".emma");
const jack = findPhone(".jack");
const initiallyAdded = emma.added;
let online = false;
let delivery;
let flight = [];
let traveler;

const showPhone = ({ rows, label, amount, balances, added }) => {
  rows.forEach((row, index) => {
    row.hidden = index >= added;
  });
  label.textContent = balances[added].label;
  amount.textContent = balances[added].amount;
  amount.classList.toggle("negative", balances[added].negative);
};

const statusText = () => {
  const waiting = emma.added - jack.added;

  if (waiting === 0) return texts.synced;
  if (online) return texts.sending;
  if (waiting === 1) return texts.waitingOne;

  return texts.waitingMany.replace("{count}", waiting);
};

const land = () => {
  flight.forEach((animation) => animation.cancel());
  flight = [];
  traveler?.remove();
};

const send = (source, target) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const settled = [...target.parentElement.querySelectorAll("li:not([hidden])")];
  const origin = demo.getBoundingClientRect();
  const from = source.getBoundingClientRect();
  const to = settled[0].getBoundingClientRect();
  const { font, color, marginBottom } = getComputedStyle(source);

  traveler = target.cloneNode(true);
  traveler.hidden = false;
  traveler.className = "traveler";
  traveler.setAttribute("aria-hidden", "true");
  Object.assign(traveler.style, {
    top: `${to.top - origin.top}px`,
    left: `${to.left - origin.left}px`,
    width: `${to.width}px`,
    color,
    font,
  });
  demo.append(traveler);

  const room = traveler.offsetHeight + parseFloat(marginBottom);
  const timing = { duration: DELIVERY_DELAY, easing: "ease-in-out", fill: "forwards" };

  flight = [
    traveler.animate(
      { translate: [`${from.left - to.left}px ${from.top - to.top}px`, "0 0"], scale: [1, 1.06, 1] },
      timing,
    ),
    ...settled.map((row) => row.animate({ translate: ["0 0", `0 ${room}px`] }, timing)),
  ];
};

const update = () => {
  clearTimeout(delivery);
  land();
  network.setAttribute("aria-checked", online);
  addButton.textContent = emma.added === emma.rows.length ? texts.restart : texts.add;
  status.textContent = statusText();
  showPhone(emma);
  showPhone(jack);

  if (online && jack.added < emma.added) {
    send(emma.rows[jack.added], jack.rows[jack.added]);
    delivery = setTimeout(() => {
      jack.added += 1;
      update();
    }, DELIVERY_DELAY);
  }
};

network.addEventListener("click", () => {
  online = !online;
  update();
});

addButton.addEventListener("click", () => {
  if (emma.added === emma.rows.length) {
    emma.added = initiallyAdded;
    jack.added = 0;
    online = false;
  } else {
    emma.added += 1;
  }

  update();
});
