fetch("data/metrics.json")
  .then(response => response.json())
  .then(data => {
    const metricsSection = document.getElementById("metrics");

    metricsSection.innerHTML = `
      <div class="metric-box">
        <h2 class="counter">0</h2>
        <p>Products Used</p>
      </div>
      <div class="metric-box">
        <h2 class="counter">0</h2>
        <p>Customers</p>
      </div>
      <div class="metric-box">
        <h2 class="counter">0</h2>
        <p>Years of Experience</p>
      </div>
    `;

    animateCounter(metricsSection.children[0].querySelector(".counter"), 5000000);
    animateCounter(metricsSection.children[1].querySelector(".counter"), 100000);
    animateCounter(metricsSection.children[2].querySelector(".counter"), 66);
  });

function animateCounter(element, target) {
  let count = 0;
  const speed = target / 100;

  const interval = setInterval(() => {
    count += speed;
    if (count >= target) {
      element.innerText = target.toLocaleString() + "+";
      clearInterval(interval);
    } else {
      element.innerText = Math.floor(count).toLocaleString();
    }
  }, 20);
}
