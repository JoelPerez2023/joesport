const COUNTRY_CODES = [
  "AR", "BO", "BR", "CL", "CO", "CR", "CU", "DO", "EC", "SV", "GT", "HN", "MX",
  "NI", "PA", "PY", "PE", "PR", "UY", "VE", "US", "CA", "ES", "FR", "DE", "IT",
  "PT", "GB", "NL", "BE", "CH", "SE", "NO", "DK", "FI", "IE", "PL", "AT", "AU",
  "NZ", "JP", "KR", "CN", "IN", "ZA"
];

function cargarPaises(selectId, defaultCode = "AR") {
  const select = document.getElementById(selectId);
  if (!select) return;

  const displayNames = new Intl.DisplayNames(["es"], { type: "region" });

  const paises = COUNTRY_CODES
    .map((code) => ({ code, name: displayNames.of(code) }))
    .filter((item) => Boolean(item.name))
    .sort((a, b) => a.name.localeCompare(b.name, "es"));

  select.innerHTML = '<option value="">Selecciona un país</option>';

  for (const { code, name } of paises) {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = name;
    if (code === defaultCode) option.selected = true;
    select.appendChild(option);
  }
}

cargarPaises("pais", "AR");
