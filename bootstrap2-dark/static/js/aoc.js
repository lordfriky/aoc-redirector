(() => {
  const yearTemplate = document.getElementById('aocYearTemplate');
  const year = 2026;

  // Add new formats here. Every {year} placeholder is replaced in the browser.
  const YEAR_TEMPLATES = [
    '$year={year};',
    'var y={year};',
    '//{year}',
    '0.0.0.0:{year}',
    'sub y{{year}}',
    'λy.{year}',
    '{year=>{year}}',
    "{'year':{year}}",
    '/^{year}$/',
    '{year}',
    '0x0000|{year}',
    'int y={year};',
    'y({year})',
    '/*{year}*/',
    '0xffff&{year}',
    '{:year {year}}',
  ];

  const renderYearTemplate = () => {
    const randomIndex = Math.floor(Math.random() * YEAR_TEMPLATES.length);
    const parts = YEAR_TEMPLATES[randomIndex].split('{year}');
    const fragment = document.createDocumentFragment();

    parts.forEach((part, index) => {
      if (part) {
        const syntax = document.createElement('span');
        syntax.className = 'aoc-year-syntax';
        syntax.textContent = part;
        fragment.appendChild(syntax);
      }

      if (index < parts.length - 1) {
        const yearValue = document.createElement('span');
        yearValue.className = 'aoc-year-value';
        yearValue.textContent = year;
        fragment.appendChild(yearValue);
      }
    });

    yearTemplate.replaceChildren(fragment);
  };

  renderYearTemplate();

  const codeElement = document.getElementById('aocLeaderboardCode');
  const copyButton = document.getElementById('aocCopyButton');
  const copyStatus = document.getElementById('aocCopyStatus');

  const code = codeElement.textContent.trim();
  const copyIcon = copyButton.querySelector('i');
  let resetTimer;

  const copyWithFallback = (text) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    const copied = document.execCommand('copy');
    textArea.remove();

    if (!copied) throw new Error('Copy command was rejected');
  };

  const copyCode = async () => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(code);
        return;
      } catch (error) {}
    }

    copyWithFallback(code);
  };

  const showCopiedState = () => {
    copyButton.classList.add('is-copied');
    copyButton.setAttribute('aria-label', 'Código copiado');
    copyButton.title = 'Código copiado';
    copyIcon.className = 'fas fa-check';
    copyStatus.textContent = 'Código copiado.';

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      copyButton.classList.remove('is-copied');
      copyButton.setAttribute('aria-label', 'Copiar código');
      copyButton.title = 'Copiar código';
      copyIcon.className = 'far fa-copy';
      copyStatus.textContent = '';
    }, 2 * 1000);
  };

  copyButton.addEventListener('click', async () => {
    try {
      await copyCode();
      showCopiedState();
    } catch (error) {
      copyStatus.textContent = 'No se pudo copiar automáticamente. Selecciona y copia el código manualmente.';
    }
  });
})();
