// DEV TOOL: Arabic font picker — remove this file + its <script> + the #font-dev-tool markup for production.
(function () {
    const tool = document.getElementById('font-dev-tool');
    if (!tool) return;

    const select = document.getElementById('font-dev-select');
    const weight = document.getElementById('font-dev-weight');
    const close = document.getElementById('font-dev-close');

    const styleEl = document.createElement('style');
    document.head.appendChild(styleEl);

    const STORAGE_KEY = 'lalingi-dev-font';
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved.family) select.value = saved.family;
    if (saved.weight) weight.value = saved.weight;

    function apply() {
        const family = select.value;
        const w = weight.value;
        styleEl.textContent = `
            h1, h2, h3, .arabic-text {
                font-family: '${family}', sans-serif !important;
                font-weight: ${w} !important;
            }
        `;
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ family, weight: w }));
    }

    select.addEventListener('change', apply);
    weight.addEventListener('change', apply);
    close.addEventListener('click', () => tool.classList.add('hidden'));

    apply();
})();
