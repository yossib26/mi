const devices = {
  apple: [
    { id: 'iphone-14', name: 'iPhone 14', base: 1800 },
    { id: 'iphone-13', name: 'iPhone 13', base: 1400 },
    { id: 'iphone-12', name: 'iPhone 12', base: 1100 },
    { id: 'iphone-11', name: 'iPhone 11', base: 850 }
  ],
  samsung: [
    { id: 'galaxy-s23', name: 'Galaxy S23', base: 1600 },
    { id: 'galaxy-s22', name: 'Galaxy S22', base: 1200 },
    { id: 'galaxy-s21', name: 'Galaxy S21', base: 950 },
    { id: 'galaxy-a54', name: 'Galaxy A54', base: 780 }
  ],
  xiaomi: [
    { id: 'xiaomi-13', name: 'Xiaomi 13', base: 1000 },
    { id: 'xiaomi-12', name: 'Xiaomi 12', base: 830 },
    { id: 'xiaomi-redmi-note-12', name: 'Redmi Note 12', base: 520 }
  ],
  huawei: [
    { id: 'huawei-p60', name: 'Huawei P60', base: 900 },
    { id: 'huawei-p50', name: 'Huawei P50', base: 760 }
  ]
};

const brandSelect = document.getElementById('brand');
const modelSelect = document.getElementById('model');
const storageSelect = document.getElementById('storage');
const powerSelect = document.getElementById('power');
const screenCrackSelect = document.getElementById('screenCrack');
const backCrackSelect = document.getElementById('backCrack');
const conditionSelect = document.getElementById('condition');
const functionalitySelect = document.getElementById('functionality');
const form = document.getElementById('tradein-form');
const resultPanel = document.getElementById('result');
const priceOutput = document.getElementById('price');
const resultNote = document.getElementById('result-note');
const choiceButtons = document.querySelectorAll('.choice-button');

brandSelect.addEventListener('change', onBrandChange);
form.addEventListener('submit', handleSubmit);
choiceButtons.forEach(button => button.addEventListener('click', handleChoiceButton));

function onBrandChange() {
  const brand = brandSelect.value;
  modelSelect.innerHTML = '<option value="">בחר דגם</option>';
  modelSelect.disabled = true;

  if (!brand || !devices[brand]) {
    return;
  }

  devices[brand].forEach(device => {
    const option = document.createElement('option');
    option.value = device.id;
    option.textContent = device.name;
    modelSelect.appendChild(option);
  });

  modelSelect.disabled = false;
}

function handleSubmit(event) {
  event.preventDefault();
  const brand = brandSelect.value;
  const modelId = modelSelect.value;
  const storage = Number(storageSelect.value);
  const power = powerSelect.value;
  const screenCrack = screenCrackSelect.value;
  const backCrack = backCrackSelect.value;
  const condition = conditionSelect.value;
  const functionality = functionalitySelect.value;

  const device = devices[brand]?.find(item => item.id === modelId);
  if (!device) {
    return;
  }

  const storageMultiplier = getStorageMultiplier(storage);
  const powerMultiplier = getPowerMultiplier(power);
  const screenMultiplier = getScreenCrackMultiplier(screenCrack);
  const backMultiplier = getBackCrackMultiplier(backCrack);
  const conditionMultiplier = getConditionMultiplier(condition);
  const functionalityMultiplier = getFunctionalityMultiplier(functionality);

  let estimatedPrice = device.base * storageMultiplier * powerMultiplier * screenMultiplier * backMultiplier * conditionMultiplier * functionalityMultiplier;
  estimatedPrice = Math.max(50, Math.round(estimatedPrice / 10) * 10);

  priceOutput.textContent = `₪${estimatedPrice.toLocaleString('he-IL')}`;
  resultPanel.hidden = false;
}

function getStorageMultiplier(storage) {
  if (storage >= 512) {
    return 1.35;
  }
  if (storage >= 256) {
    return 1.2;
  }
  if (storage >= 128) {
    return 1.1;
  }
  return 1.0;
}

function getPowerMultiplier(power) {
  switch (power) {
    case 'on':
      return 1.0;
    case 'off':
      return 0.75;
    default:
      return 1.0;
  }
}

function getScreenCrackMultiplier(screenCrack) {
  switch (screenCrack) {
    case 'intact':
      return 1.0;
    case 'cracked':
      return 0.75;
    default:
      return 1.0;
  }
}

function getBackCrackMultiplier(backCrack) {
  switch (backCrack) {
    case 'intact':
      return 1.0;
    case 'cracked':
      return 0.9;
    default:
      return 1.0;
  }
}

function handleChoiceButton(event) {
  const button = event.currentTarget;
  const group = button.closest('.choice-buttons');
  const value = button.dataset.value;
  const hiddenInput = document.getElementById(group.dataset.name);

  hiddenInput.value = value;
  group.querySelectorAll('.choice-button').forEach(btn => {
    btn.classList.toggle('active', btn === button);
  });
}

function getConditionMultiplier(condition) {
  switch (condition) {
    case 'excellent':
      return 1.0;
    case 'good':
      return 0.9;
    case 'fair':
      return 0.75;
    case 'poor':
      return 0.55;
    default:
      return 1.0;
  }
}

function getFunctionalityMultiplier(functionality) {
  switch (functionality) {
    case 'full':
      return 1.0;
    case 'minor':
      return 0.87;
    case 'screen':
      return 0.7;
    case 'notWorking':
      return 0.25;
    default:
      return 1.0;
  }
}
