const input = document.querySelector('#query');
const status = document.querySelector('#status');
const results = document.querySelector('#results');
const unlockForm = document.querySelector('#unlock-form');
const passphrase = document.querySelector('#passphrase');
const unlockButton = document.querySelector('#unlock-button');
const unlockStatus = document.querySelector('#unlock-status');
const language = document.querySelector('#language');
const intro = document.querySelector('#intro');
const clearQuery = document.querySelector('#clear-query');
const togglePassword = document.querySelector('#toggle-password');
const offlineStatus = document.querySelector('#offline-status');
const quoteNote = document.querySelector('#quote-note');
const translations = {
  es: {
    passphrase: 'Contraseña del catálogo',
    unlock: 'Abrir catálogo',
    unlocking: 'Abriendo catálogo…',
    wrongPassword: 'Contraseña incorrecta o archivo dañado.',
    unavailable: 'El catálogo no está disponible. Vuelve a intentarlo.',
    secureContext: 'Abre el sitio por HTTPS o desde localhost.',
    locale: 'es-CL',
    heading: 'Busqueda Catalogo Ansul para RAFA',
    language: 'Idioma',
    credit: 'Creado y diseñado por A-Teams',
    updated: 'Última actualización',
    updateDetail: 'Lista completa de números de parte ANSUL',
    intro: 'Ingresa la contraseña para abrir el catálogo.',
    offlinePreparing: 'Preparando el catálogo para usarlo sin internet…',
    offlineReady: 'Catálogo listo para usar sin internet en este navegador.',
    offlineUnavailable: 'No se pudo preparar el catálogo sin internet. Recarga la página con conexión.',
    help: '¿Sin contraseña? Solicítala a tu administrador.',
    show: 'Mostrar',
    hide: 'Ocultar',
    clear: 'Borrar',
    latest: 'Más reciente',
    order: ' · la más reciente primero',
    source: 'Fuente',
    example: 'Ej. Caterpillar 966',
    disclaimer: 'Sitio de prueba: no es una página oficial de ANSUL ni de Johnson Controls.',
    query: 'Marca o modelo del equipo',
    results: 'Estimaciones encontradas',
    browse: count => 'Busca entre ' + count + ' estimaciones.',
    found: count => count + (count === 1 ? ' estimación encontrada' : ' estimaciones encontradas'),
    limit: ' Especifica el modelo para ver menos resultados.',
    none: 'Sin coincidencias. Prueba con la marca y el código del modelo.',
    missing: 'Sin dato en la estimación',
    share: 'Compartir',
    copy: 'Copiar texto',
    copyLabel: 'Texto de la estimación',
    shareFailed: 'Puedes usar Copiar texto y pegarlo en WhatsApp.',
    copied: 'Texto copiado.',
    copyManually: 'Copia el texto seleccionado.',
    unknownDate: 'Fecha sin identificar',
    nozzles: 'Boquillas',
    tanks: 'Estanques',
    perTank: ' gal c/u',
    page: 'pág.',
    note: 'Referencia para cotización. El diseño final requiere evaluar el riesgo del vehículo específico.'
  },
  en: {
    passphrase: 'Catalog password',
    unlock: 'Unlock catalog',
    unlocking: 'Unlocking catalog…',
    wrongPassword: 'Incorrect password or damaged catalog file.',
    unavailable: 'The catalog is unavailable. Try again.',
    secureContext: 'Open the site over HTTPS or from localhost.',
    locale: 'en-US',
    heading: 'Search the ANSUL Catalog for RAFA',
    language: 'Language',
    credit: 'Created and designed by A-Teams',
    updated: 'Last updated',
    updateDetail: 'Complete ANSUL parts list',
    intro: 'Enter the password to open the catalog.',
    offlinePreparing: 'Preparing the catalog for offline use…',
    offlineReady: 'The catalog is ready to use offline in this browser.',
    offlineUnavailable: 'Could not prepare the catalog for offline use. Reload the page while connected.',
    help: 'Need a password? Ask your administrator.',
    show: 'Show',
    hide: 'Hide',
    clear: 'Clear',
    latest: 'Most recent',
    order: ' · newest first',
    source: 'Source',
    example: 'e.g. Caterpillar 966',
    disclaimer: 'This is a test site. It is not an official ANSUL or Johnson Controls website.',
    query: 'Equipment make or model',
    results: 'Matching estimates',
    browse: count => 'Search ' + count + ' estimates.',
    found: count => count + (count === 1 ? ' estimate found' : ' estimates found'),
    limit: ' Enter a more specific model to narrow the results.',
    none: 'No matches. Try the make and model code.',
    missing: 'Unavailable in the estimate',
    share: 'Share',
    copy: 'Copy text',
    copyLabel: 'Estimate text',
    shareFailed: 'Use Copy text to paste the estimate into WhatsApp.',
    copied: 'Text copied.',
    copyManually: 'Copy the selected text.',
    unknownDate: 'Date unavailable',
    nozzles: 'Nozzles',
    tanks: 'Tanks',
    perTank: ' gal each',
    page: 'p.',
    note: 'For quotation purposes. Final design requires a risk assessment of the specific vehicle.'
  },
  pt: {
    passphrase: 'Senha do catálogo',
    unlock: 'Abrir catálogo',
    unlocking: 'Abrindo catálogo…',
    wrongPassword: 'Senha incorreta ou arquivo do catálogo corrompido.',
    unavailable: 'O catálogo está indisponível. Tente novamente.',
    secureContext: 'Abra o site por HTTPS ou pelo localhost.',
    locale: 'pt-BR',
    heading: 'Busca no Catálogo ANSUL para RAFA',
    language: 'Idioma',
    credit: 'Criado e desenvolvido por A-Teams',
    updated: 'Última atualização',
    updateDetail: 'Lista completa de códigos de peças ANSUL',
    intro: 'Digite a senha para abrir o catálogo.',
    offlinePreparing: 'Preparando o catálogo para uso sem internet…',
    offlineReady: 'O catálogo está pronto para uso sem internet neste navegador.',
    offlineUnavailable: 'Não foi possível preparar o catálogo para uso sem internet. Recarregue a página com conexão.',
    help: 'Precisa de uma senha? Solicite ao administrador.',
    show: 'Mostrar',
    hide: 'Ocultar',
    clear: 'Limpar',
    latest: 'Mais recente',
    order: ' · mais recentes primeiro',
    source: 'Fonte',
    example: 'Ex.: Caterpillar 966',
    disclaimer: 'Este é um site de teste e não é uma página oficial da ANSUL ou da Johnson Controls.',
    query: 'Marca ou modelo do equipamento',
    results: 'Estimativas encontradas',
    browse: count => 'Pesquise entre ' + count + ' estimativas.',
    found: count => count + (count === 1 ? ' estimativa encontrada' : ' estimativas encontradas'),
    limit: ' Informe um modelo mais específico para reduzir os resultados.',
    none: 'Nenhum resultado. Tente a marca e o código do modelo.',
    missing: 'Informação indisponível na estimativa',
    share: 'Compartilhar',
    copy: 'Copiar texto',
    copyLabel: 'Texto da estimativa',
    shareFailed: 'Use Copiar texto e cole a estimativa no WhatsApp.',
    copied: 'Texto copiado.',
    copyManually: 'Copie o texto selecionado.',
    unknownDate: 'Data não identificada',
    nozzles: 'Bicos',
    tanks: 'Tanques',
    perTank: ' gal cada',
    page: 'pág.',
    note: 'Referência para cotação. O projeto final exige uma avaliação de risco do veículo específico.'
  }
};
let t;

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

let index = [];
let unlockState = '';
let offlineState = 'offlinePreparing';

function setOfflineState(state) {
  offlineState = state;
  offlineStatus.textContent = t[state];
  offlineStatus.hidden = false;
}

async function prepareOffline() {
  if (!('serviceWorker' in navigator)) {
    setOfflineState('offlineUnavailable');
    return;
  }

  const workers = navigator.serviceWorker;
  if (workers.controller) setOfflineState('offlineReady');
  workers.addEventListener('controllerchange', () => {
    if (workers.controller) setOfflineState('offlineReady');
  });

  try {
    const registration = await workers.register('./sw.js');
    if (!workers.controller && registration.installing) {
      const installing = registration.installing;
      installing.addEventListener('statechange', () => {
        if (installing.state === 'redundant' && !workers.controller) {
          setOfflineState('offlineUnavailable');
        }
      });
    }
  } catch {
    if (!workers.controller) setOfflineState('offlineUnavailable');
  }
}

function showUnlockState(state) {
  unlockState = state;
  unlockStatus.textContent = state ? t[state] : '';
}

unlockForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (unlockButton.disabled) return;
  if (!globalThis.crypto?.subtle) {
    showUnlockState('secureContext');
    return;
  }
  unlockButton.disabled = true;
  showUnlockState('unlocking');
  const password = passphrase.value;
  try {
    const material = await crypto.subtle.importKey(
      'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']
    );
    const records = await decryptCatalog('catalogo.enc?v=clave-v2', material);
    partKey = material;
    index = records.map(record => ({
      record,
      key: normalize(record.name + ' ' + record.estimate)
    }));
    passphrase.value = '';
    passphrase.type = 'password';
    intro.hidden = true;
    unlockForm.hidden = true;
    document.querySelector('#search-modes').hidden = false;
    document.querySelector('#search-panel').hidden = false;
    input.disabled = false;
    render();
    input.focus();
  } catch (error) {
    showUnlockState(error.name === 'OperationError' ? 'wrongPassword' : 'unavailable');
    passphrase.focus();
    passphrase.select();
  } finally {
    unlockButton.disabled = false;
  }
});

async function decryptCatalog(path, material) {
  const response = await fetch(path);
  if (!response.ok) throw new Error('Catalog fetch failed');
  const payload = new Uint8Array(await response.arrayBuffer());
  if (payload.length < 45 || payload[0] !== 1) throw new Error('Unsupported catalog format');
  const key = await crypto.subtle.deriveKey({
    name: 'PBKDF2', hash: 'SHA-256', salt: payload.subarray(1, 17), iterations: 600000
  }, material, {name: 'AES-GCM', length: 256}, false, ['decrypt']);
  const decoded = await crypto.subtle.decrypt({
    name: 'AES-GCM', iv: payload.subarray(17, 29)
  }, key, payload.subarray(29));
  return JSON.parse(new TextDecoder().decode(decoded));
}

function element(tag, value) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  return node;
}

function metric(label, items) {
  const group = element('div');
  group.className = 'metric';
  const value = element('dd');
  if (items.length) {
    const list = element('ul');
    for (const {description, part} of items) {
      const line = element('li', description);
      const number = element('span', 'P/N ' + part);
      number.className = 'part-number';
      line.append(number);
      list.append(line);
    }
    value.append(list);
  } else {
    value.textContent = t.missing;
  }
  group.append(element('dt', label), value);
  return group;
}

function resultActions(message) {
  const actions = element('div');
  actions.className = 'actions';
  const share = element('button', t.share);
  const copy = element('button', t.copy);
  share.type = copy.type = 'button';
  const feedback = element('p');
  feedback.className = 'feedback';
  feedback.setAttribute('role', 'status');
  const manualCopy = element('textarea');
  manualCopy.hidden = true;
  manualCopy.readOnly = true;
  manualCopy.rows = 6;
  manualCopy.value = message;
  manualCopy.setAttribute('aria-label', t.copyLabel);

  share.addEventListener('click', async () => {
    feedback.textContent = '';
    if (navigator.share && (!navigator.canShare || navigator.canShare({ text: message }))) {
      try {
        await navigator.share({ text: message });
      } catch (error) {
        if (error.name !== 'AbortError') {
          feedback.textContent = t.shareFailed;
        }
      }
      return;
    }
    window.open('https://wa.me/?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message);
      manualCopy.hidden = true;
      feedback.textContent = t.copied;
    } catch {
      manualCopy.hidden = false;
      manualCopy.focus();
      manualCopy.select();
      feedback.textContent = t.copyManually;
    }
  });

  actions.append(share, copy);
  return [actions, feedback, manualCopy];
}

function renderRecord(record) {
  const card = element('article');
  card.className = 'estimate';
  const heading = element('header');
  heading.className = 'estimate-header';
  const identity = element('div');
  const units = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 2 });
  const date = record.date ? new Intl.DateTimeFormat(t.locale, {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC'
  }).format(new Date(record.date)) : t.unknownDate;
  const meta = element('p', record.estimate ? date + ' · ' + record.estimate : date);
  meta.className = 'estimate-meta';
  identity.append(element('h2', record.name), meta);
  heading.append(identity);
  if (record.date) {
    const badge = element('span', t.latest);
    badge.className = 'badge badge-latest';
    heading.append(badge);
  }

  const fields = [
    [t.nozzles, record.nozzles.map(([qty, model, part]) => ({
      description: qty + ' × ' + model, part
    }))],
    [t.tanks, record.tanks.map(([qty, model, part, , capacity]) => ({
      description: qty + ' × ' + model + (capacity === null ? '' : ' · ' + units.format(capacity) + t.perTank), part
    }))]
  ];
  const specs = element('dl');
  specs.append(...fields.map(([label, items]) => metric(label, items)));
  const pages = [...new Set([...record.nozzles.map(p => p[3]), ...record.tanks.map(p => p[3])])].sort((a,b) => a-b);
  const source = element('p', t.source + ': ' + record.file + ' · ' + t.page + ' ' + pages.join(', ') + ' · ' + record.folder);
  source.className = 'source';
  const message = [
    record.name + ' · ' + meta.textContent,
    ...fields.map(([label, items]) => {
      const values = items.map(({description, part}) => description + ' · P/N ' + part);
      return label + ': ' + (values.join(' / ') || t.missing);
    }),
    '',
    source.textContent,
    t.note
  ].join('\n');
  card.append(heading, specs, ...resultActions(message), source);
  return card;
}

function render() {
  const search = normalize(input.value);
  const tokens = search.split(' ').filter(Boolean);
  const compact = search.replaceAll(' ', '');
  clearQuery.hidden = !input.value;
  quoteNote.hidden = true;
  results.replaceChildren();
  if (!tokens.length) {
    status.textContent = t.browse(index.length);
    return;
  }

  const matches = index.filter(({key}) => tokens.every(token => key.includes(token)) ||
    key.replaceAll(' ', '').includes(compact))
    .sort((a, b) => b.record.date.localeCompare(a.record.date));
  const models = new Set();
  const latest = matches.filter(({record}) => {
    const model = normalize(record.name);
    if (models.has(model)) return false;
    models.add(model);
    return true;
  });
  const displayLimit = 30;
  status.textContent = latest.length
    ? t.found(latest.length) + (latest.length > 1 ? t.order : '') +
      (latest.length > displayLimit ? t.limit : '')
    : t.none;
  results.append(...latest.slice(0, displayLimit).map(({record}) => renderRecord(record)));
  quoteNote.hidden = !latest.length;
}

function setLanguage(value) {
  const selected = Object.hasOwn(translations, value) ? value : 'es';
  t = translations[selected];
  language.value = selected;
  document.documentElement.lang = t.locale;
  document.querySelector('h1').textContent = t.heading;
  language.setAttribute('aria-label', t.language);
  document.querySelector('#site-credit').textContent = t.credit;
  document.querySelector('#last-update-label').textContent = t.updated;
  const updatedDate = document.querySelector('#last-update-date');
  updatedDate.textContent = new Intl.DateTimeFormat(t.locale, { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(updatedDate.dateTime));
  document.querySelector('#last-update-detail').textContent = t.updateDetail;
  intro.textContent = t.intro;
  document.querySelector('#access-help').textContent = t.help;
  clearQuery.textContent = t.clear;
  quoteNote.textContent = t.note;
  updatePasswordToggle();
  document.querySelector('#disclaimer').textContent = t.disclaimer;
  document.querySelector('label[for="query"]').textContent = t.query;
  input.placeholder = t.example;
  document.querySelector('label[for="passphrase"]').textContent = t.passphrase;
  unlockButton.textContent = t.unlock;
  showUnlockState(unlockState);
  setOfflineState(offlineState);
  results.setAttribute('aria-label', t.results);
  translateParts();
  render();
}

function updatePasswordToggle() {
  togglePassword.textContent = passphrase.type === 'password' ? t.show : t.hide;
}

togglePassword.addEventListener('click', () => {
  passphrase.type = passphrase.type === 'password' ? 'text' : 'password';
  updatePasswordToggle();
});
clearQuery.addEventListener('click', () => {
  input.value = '';
  render();
  input.focus();
});

let savedLanguage;
try {
  savedLanguage = localStorage.getItem('estimates-language');
} catch {
  // The selector still works if the browser blocks storage.
}
language.disabled = false;
input.addEventListener('input', render);
language.addEventListener('change', () => {
  setLanguage(language.value);
  try {
    localStorage.setItem('estimates-language', language.value);
  } catch {
    // The current selection remains active for this visit.
  }
});
const equipmentMode = document.querySelector('#equipment-mode');
const partsMode = document.querySelector('#parts-mode');
const partsPanel = document.querySelector('#parts-panel');
const priceList = document.querySelector('#price-list');
const moreParts = document.querySelector('#more-parts');
const partInput = document.querySelector('#part-query');
const partStatus = document.querySelector('#parts-status');
const partResults = document.querySelector('#part-results');
const clearPart = document.querySelector('#clear-part');
const partText = {
  es: {
    modes: 'Tipo de búsqueda', equipment: 'Por equipo', parts: 'Por número de parte',
    label: 'Nombre o número de parte', example: 'Ej. LVS-5, boquilla o 448640', results: 'Partes encontradas', manual: 'Manual', source: 'Fuente',
    loading: 'Cargando el índice de partes…', unavailable: 'No se pudo abrir el índice. Vuelve a seleccionar Por número de parte para reintentar.',
    hint: 'Escribe al menos 2 caracteres del nombre o número de parte.', none: 'Sin coincidencias en el índice de partes.',
    count: n => n === 1 ? '1 número de parte encontrado' : n + ' números de parte encontrados',
    priceList: 'Lista de precios (PriceList)', all: 'Todas las listas', unlisted: 'Fuera de la lista de precios', more: 'Ver más partes',
    showing: (shown, total) => 'Mostrando ' + shown + ' de ' + total, pages: 'pág. PDF', rows: 'filas', listSource: 'Lista Ansul', original: 'Descripción original'
  },
  en: {
    modes: 'Search type', equipment: 'By equipment', parts: 'By part number',
    label: 'Part name or number', example: 'e.g. LVS-5, nozzle or 448640', results: 'Matching parts', manual: 'Manual', source: 'Source',
    loading: 'Loading the parts index…', unavailable: 'Could not open the index. Select By part number again to retry.',
    hint: 'Enter at least 2 characters of the part name or number.', none: 'No matches in the parts index.',
    count: n => n === 1 ? '1 part number found' : n + ' part numbers found',
    priceList: 'Price list', all: 'All price lists', unlisted: 'Outside the price list', more: 'Show more parts',
    showing: (shown, total) => 'Showing ' + shown + ' of ' + total, pages: 'PDF p.', rows: 'rows', listSource: 'ANSUL List', original: 'Original description'
  },
  pt: {
    modes: 'Tipo de busca', equipment: 'Por equipamento', parts: 'Por código de peça',
    label: 'Nome ou código da peça', example: 'Ex.: LVS-5, bico ou 448640',
    results: 'Peças encontradas', manual: 'Manual', source: 'Fonte',
    loading: 'Carregando o índice de peças…',
    unavailable: 'Não foi possível abrir o índice. Selecione Por código de peça para tentar novamente.',
    hint: 'Digite pelo menos 2 caracteres do nome ou código da peça.',
    none: 'Nenhum resultado no índice de peças.',
    count: n => n === 1 ? '1 código de peça encontrado' : n + ' códigos de peça encontrados',
    priceList: 'Lista de preços (PriceList)', all: 'Todas as listas', unlisted: 'Fora da lista de preços',
    more: 'Mostrar mais peças', showing: (shown, total) => 'Mostrando ' + shown + ' de ' + total,
    pages: 'pág. do PDF', rows: 'linhas', listSource: 'Lista Ansul', original: 'Descrição original'
  }
};
let partKey;
let parts;
let partTranslations;
let partLoad = 'loading';
const partsPerPage = 24;
let partsLimit = partsPerPage;
const partNumberOrder = new Intl.Collator('en', { numeric: true });

function translateParts() {
  const labels = partText[language.value];
  document.querySelector('#search-modes').setAttribute('aria-label', labels.modes);
  equipmentMode.textContent = labels.equipment;
  partsMode.textContent = labels.parts;
  document.querySelector('#parts-label').textContent = labels.label;
  partInput.placeholder = labels.example;
  clearPart.textContent = t.clear;
  document.querySelector('#price-list-label').textContent = labels.priceList;
  moreParts.textContent = labels.more;
  renderPriceLists(labels);
  partResults.setAttribute('aria-label', labels.results);
  renderParts();
}

function renderPriceLists(labels) {
  const selection = priceList.value;
  const labelsOrder = new Intl.Collator(t.locale, { numeric: true });
  const lists = [...new Set(parts?.flatMap(record => record.priceLists) ?? [])]
    .sort((a, b) => labelsOrder.compare(translateCatalogText(a), translateCatalogText(b)));
  const all = element('option', labels.all);
  all.value = '';
  priceList.replaceChildren(all);
  for (const list of lists) {
    const option = element('option', translateCatalogText(list));
    option.title = list;
    option.value = list;
    priceList.append(option);
  }
  if (parts?.some(record => !record.priceLists.length)) {
    const unlisted = element('option', labels.unlisted);
    unlisted.value = '__unlisted__';
    priceList.append(unlisted);
  }
  priceList.value = selection;
}

function translateCatalogText(text) {
  const dictionary = partTranslations?.[language.value];
  return dictionary && Object.hasOwn(dictionary, text) ? dictionary[text] : text;
}

function describeSource(source, labels) {
  if (source.rows?.length) {
    const name = source.file === 'Ansul Price List (1).xlsx' ? labels.listSource : source.file;
    return labels.source + ': ' + name + ' · ' + labels.rows + ' ' + source.rows.join(', ');
  }
  if (!source.pages.length) return labels.source + ': ' + source.file;
  return labels.manual + ': ' + source.file + ' · ' + labels.pages + ' ' + source.pages.join(', ');
}

function partAliases(description) {
  const words = [
    [/\bnozzles?\b/, 'boquilla boquillas bico bicos'],
    [/\btanks?\b/, 'estanque estanques tanque tanques'],
    [/\bbrackets?\b/, 'soporte soportes suporte suportes'],
    [/\bcables?\b/, 'cable cables cabo cabos'],
    [/\bvalves?\b/, 'valvula valvulas'],
    [/\bcartridges?\b/, 'cartucho cartuchos'],
    [/\bhoses?\b/, 'manguera mangueras mangueira mangueiras'],
    [/\bactuators?\b/, 'actuador actuadores atuador atuadores'],
    [/\bagents?\b/, 'agente agentes']
  ];
  return words.filter(([pattern]) => pattern.test(description)).map(([, aliases]) => aliases).join(' ');
}

function renderParts() {
  const labels = partText[language.value];
  const query = normalize(partInput.value);
  const term = query.replaceAll(' ', '').toUpperCase();
  const exactNumber = partInput.value.trim().toUpperCase();
  const tokens = query.split(' ');
  clearPart.hidden = !partInput.value;
  partResults.replaceChildren();
  moreParts.hidden = true;
  const selectedList = priceList.value;
  if (!parts || (term.length < 2 && (!selectedList || query))) {
    partStatus.textContent = parts ? labels.hint : labels[partLoad];
    return;
  }
  const matches = parts.flatMap(record => {
    if (selectedList === '__unlisted__' && record.priceLists.length) return [];
    if (selectedList && selectedList !== '__unlisted__' && !record.priceLists.includes(selectedList)) return [];
    if (!query) return [{record, rank: 0}];
    if (record.number === exactNumber) return [{record, rank: 0}];
    const compactNumber = normalize(record.number).replaceAll(' ', '').toUpperCase();
    if (compactNumber === term) return [{record, rank: 1}];
    if (compactNumber.startsWith(term)) return [{record, rank: 2}];
    if (compactNumber.includes(term)) return [{record, rank: 3}];
    const descriptions = [record.description, ...(record.descriptions ?? [])];
    const matchedDescription = descriptions.find(text => {
      const description = normalize(text);
      const localized = normalize(translateCatalogText(text));
      const keywords = [description, localized, partAliases(description), localized.replaceAll(' ', ''),
        description.replaceAll(' ', '')].join(' ');
      return tokens.every(token => keywords.includes(token));
    });
    if (matchedDescription) return [{record, rank: 4, matchedDescription}];
    return [];
  }).sort((a, b) => a.rank - b.rank || partNumberOrder.compare(a.record.number, b.record.number));
  moreParts.hidden = matches.length <= partsLimit;
  partStatus.textContent = moreParts.hidden ? (matches.length ? labels.count(matches.length) : labels.none)
    : labels.showing(partsLimit, matches.length);
  for (const {record, matchedDescription} of matches.slice(0, partsLimit)) {
    const item = element('li');
    const expandable = record.sources.length > 1;
    const title = element(expandable ? 'summary' : 'div');
    const original = matchedDescription ?? record.description;
    const description = translateCatalogText(original);
    title.append(element('strong', record.number), element('span', description));
    if (description !== original) {
      const originalLine = element('span', labels.original + ': ' + original);
      originalLine.className = 'part-manual';
      title.append(originalLine);
    }
    const sourceLine = element('span', describeSource(record.sources[0], labels));
    sourceLine.className = 'part-manual';
    title.append(sourceLine);

    if (expandable) {
      const entry = element('details');
      const sources = element('ul');
      sources.className = 'part-sources';
      for (const source of record.sources.slice(1)) {
        sources.append(element('li', describeSource(source, labels)));
      }
      entry.append(title, sources);
      entry.open = matches.length === 1;
      item.append(entry);
    } else {
      title.className = 'part-single';
      title.tabIndex = 0;
      item.append(title);
    }
    partResults.append(item);
  }
}

async function selectSearchMode(showParts) {
  equipmentMode.setAttribute('aria-pressed', String(!showParts));
  partsMode.setAttribute('aria-pressed', String(showParts));
  document.querySelector('#search-panel').hidden = showParts;
  partsPanel.hidden = !showParts;
  (showParts ? partInput : input).focus();
  if (!showParts || parts || !partKey) return;
  const material = partKey;
  partKey = undefined;
  partLoad = 'loading';
  renderParts();
  try {
    const catalog = await decryptCatalog('partes.enc?v=catalogo-trilingue-20261210', material);
    parts = Array.isArray(catalog) ? catalog : catalog.parts;
    partTranslations = catalog.translations;
    renderPriceLists(partText[language.value]);
    priceList.disabled = false;
  } catch {
    partLoad = 'unavailable';
    partKey = material;
  }
  renderParts();
}

equipmentMode.addEventListener('click', () => selectSearchMode(false));
partsMode.addEventListener('click', () => selectSearchMode(true));
function resetPartResults() {
  partsLimit = partsPerPage;
  renderParts();
}
partInput.addEventListener('input', resetPartResults);
priceList.addEventListener('change', resetPartResults);
moreParts.addEventListener('click', () => {
  const next = partsLimit;
  partsLimit += partsPerPage;
  renderParts();
  partResults.children[next]?.querySelector('summary, .part-single')?.focus();
});
partInput.addEventListener('keydown', event => {
  if (event.key !== 'ArrowDown') return;
  const first = partResults.querySelector('summary, .part-single');
  if (!first) return;
  event.preventDefault();
  first.focus();
});
clearPart.addEventListener('click', () => {
  partInput.value = '';
  resetPartResults();
  partInput.focus();
});

setLanguage(savedLanguage);
prepareOffline();
