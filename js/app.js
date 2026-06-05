/**
 * app.js — Form logic for the Partify vehicle parts finder
 *
 * Responsibilities:
 *  - Populate and reset cascading dropdowns (Year → Make → Model → Product Type)
 *  - Build the destination URL from selected values
 *  - Navigate to the Partify collections page on submit
 */

// DOM References

const selYear  = document.getElementById('sel-year');
const selMake  = document.getElementById('sel-make');
const selModel = document.getElementById('sel-model');
const selType  = document.getElementById('sel-type');
const btnGo    = document.getElementById('btn-go');
const btnReset = document.getElementById('btn-reset');

// Helpers

/**
 * Populates a <select> element with a sorted list of values.
 * @param {HTMLSelectElement} sel
 * @param {Iterable<string>} values
 * @param {string} placeholder - Text for the default empty option
 */
function populate(sel, values, placeholder) {
  sel.innerHTML = `<option value="">${placeholder}</option>`;
  for (const v of [...values].sort()) {
    const opt = document.createElement('option');
    opt.value = opt.textContent = v;
    sel.appendChild(opt);
  }
}

/**
 * Resets a <select> to its placeholder state and disables it.
 * @param {HTMLSelectElement} sel
 * @param {string} placeholder
 */
function resetSelect(sel, placeholder) {
  sel.innerHTML = `<option value="">${placeholder}</option>`;
  sel.disabled = true;
}

/**
 * Builds the Partify collection URL from the selected form values.
 * @param {string} year
 * @param {string} make
 * @param {string} model
 * @param {string} type - Optional product type filter
 * @returns {string} Full URL
 */
function buildURL(year, make, model, type) {
  const slug = `${year}-${make}-${model}`.replace(/\s+/g, '-');
  let url = `https://partifyusa.com/collections/${slug}`;
  if (type) {
    url += `?filter.p.product_type=${encodeURIComponent(type)}`;
  }
  return url;
}

/**
 * Enables or disables the submit button based on whether
 * the three required fields (Year, Make, Model) are selected.
 */
function updateSubmitButton() {
  btnGo.disabled = !(selYear.value && selMake.value && selModel.value);
}

// Initialise Year Dropdown

populate(selYear, Object.keys(catalog), '— Select Year —');

// Cascading Change Handlers

selYear.addEventListener('change', () => {
  resetSelect(selMake,  '— Select Make —');
  resetSelect(selModel, '— Select Model —');
  resetSelect(selType,  '— All Products —');
  updateSubmitButton();

  if (!selYear.value) return;
  populate(selMake, Object.keys(catalog[selYear.value]), '— Select Make —');
  selMake.disabled = false;
});

selMake.addEventListener('change', () => {
  resetSelect(selModel, '— Select Model —');
  resetSelect(selType,  '— All Products —');
  updateSubmitButton();

  if (!selMake.value) return;
  populate(selModel, Object.keys(catalog[selYear.value][selMake.value]), '— Select Model —');
  selModel.disabled = false;
});

selModel.addEventListener('change', () => {
  resetSelect(selType, '— All Products —');
  updateSubmitButton();

  if (!selModel.value) return;
  const types = catalog[selYear.value][selMake.value][selModel.value];
  populate(selType, types, '— All Products —');
  selType.disabled = false;
});

selType.addEventListener('change', updateSubmitButton);

// Submit

btnGo.addEventListener('click', () => {
  if (!selYear.value || !selMake.value || !selModel.value) return;
  const url = buildURL(selYear.value, selMake.value, selModel.value, selType.value);
  window.open(url, '_blank');
});

// Reset

btnReset.addEventListener('click', () => {
  selYear.value = '';
  resetSelect(selMake,  '— Select Make —');
  resetSelect(selModel, '— Select Model —');
  resetSelect(selType,  '— All Products —');
  populate(selYear, Object.keys(catalog), '— Select Year —');
  selYear.disabled = false;
  btnGo.disabled = true;
});