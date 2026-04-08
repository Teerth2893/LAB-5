
const CONVERSION = {
  usd: { symbol: '$',  rate: 1     },
  eur: { symbol: '€',  rate: 0.95  },
  inr: { symbol: '₹',  rate: 85    }
};

const TAX_RATE = 0.11; // 11%

const form          = document.getElementById('tipForm');
const billTotalEl   = document.getElementById('billTotal');
const billWithTaxEl = document.getElementById('billWithTax');
const currencyEl    = document.getElementById('currency');
const tipSliderEl   = document.getElementById('tipSlider');
const tipPctEl      = document.getElementById('tipPercentage');
const tipAmountEl   = document.getElementById('tipAmount');
const convertedTipEl   = document.getElementById('convertedTip');
const convertedTotalEl = document.getElementById('convertedTotal');
const billErrorEl      = document.getElementById('billError');
const taxExemptEl      = document.getElementById('taxExempt');
const billWithTipEl    = document.getElementById('billWithTip');

function updateSliderTrack(slider) {
  const pct = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  slider.style.setProperty('--slider-pct', pct + '%');
}

function resetOutputs() {
  billWithTaxEl.value    = '';
  tipPctEl.value         = '0%';
  tipAmountEl.value      = '';
  billWithTipEl.value    = '';
  convertedTipEl.value   = '';
  convertedTotalEl.value = '';
  tipSliderEl.value      = 0;
  updateSliderTrack(tipSliderEl);
}

function setError(msg) {
  billErrorEl.textContent = msg;
  billTotalEl.classList.add('invalid');
}

function clearError() {
  billErrorEl.textContent = '';
  billTotalEl.classList.remove('invalid');
}

function calculate() {
  const rawBill   = billTotalEl.value.trim();
  const tipPct    = parseFloat(tipSliderEl.value);          
  const currency  = currencyEl.value;
  const { symbol, rate } = CONVERSION[currency];

  tipPctEl.value = tipPct + '%';
  updateSliderTrack(tipSliderEl);

  if (rawBill === '') {
    clearError();
    resetOutputs();
    tipPctEl.value = tipPct + '%'; 
    return;
  }

  if (isNaN(rawBill) || rawBill === '') {
    setError('⚠ Please enter a valid number.');
    resetOutputs();
    tipPctEl.value = tipPct + '%';
    return;
  }

  const bill = parseFloat(rawBill);

  if (bill < 0) {
    setError('⚠ Bill total cannot be negative.');
    resetOutputs();
    tipPctEl.value = tipPct + '%';
    return;
  }

  if (bill === 0) {
    clearError();
    resetOutputs();
    tipPctEl.value = tipPct + '%';
    return;
  }

  clearError();

  const isExempt           = taxExemptEl.checked;
  const tipAmount          = bill * (tipPct / 100);
  const taxAmount          = isExempt ? 0 : bill * TAX_RATE;
  const billWithTax        = bill + taxAmount;
  const billWithTip        = bill + tipAmount;
  const totalWithTipAndTax = billWithTax + tipAmount;

  const convertedTip   = tipAmount * rate;
  const convertedTotal = totalWithTipAndTax * rate;

  billWithTaxEl.value    = '$' + billWithTax.toFixed(2);
  tipAmountEl.value      = '$' + tipAmount.toFixed(2);
  billWithTipEl.value    = '$' + billWithTip.toFixed(2);
  convertedTipEl.value   = symbol + convertedTip.toFixed(2);
  convertedTotalEl.value = symbol + convertedTotal.toFixed(2);
}


form.addEventListener('input', calculate);

updateSliderTrack(tipSliderEl);
