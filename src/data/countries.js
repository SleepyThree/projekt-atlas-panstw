const API_URL = '/api';

const normalizeCountry = (country) => {
  const languages = {};

  if (Array.isArray(country.languages)) {
    country.languages.forEach((language, index) => {
      languages[language.code || index] =
        language.name || language.native_name || 'Brak danych';
    });
  }

  return {
    name: {
      common: country.names?.common || 'Brak danych',
      official: country.names?.official || 'Brak danych',
    },

    cca3: country.codes?.alpha_3 || '',
    cca2: country.codes?.alpha_2 || '',

    capital: Array.isArray(country.capitals)
      ? country.capitals.map(capital => capital.name)
      : [],

    population: country.population ?? null,
    area: country.area?.kilometers ?? null,

    flags: {
      png: country.flag?.url_png || '',
      svg: country.flag?.url_svg || '',
      alt: country.flag?.description || '',
    },

    languages,
    currencies: country.currencies || {},

    region: country.region || '',
    subregion: country.subregion || '',
    continents: country.continents || [],
  };
};

export async function getAllCountries() {
  let countries = [];
  let offset = 0;
  const limit = 100;

  while (true) {
    const response = await fetch(
      `${API_URL}?limit=${limit}&offset=${offset}`
    );

    const result = await response.json();

    if (!response.ok || result.errors?.length) {
      throw new Error(
        result.errors?.[0]?.message || 'Błąd pobierania państw.'
      );
    }

    const page = result.data?.objects;

    if (!Array.isArray(page)) {
      throw new Error('API nie zwróciło listy państw.');
    }

    countries.push(...page);

    if (!result.data.meta?.more) {
      break;
    }

    offset += limit;
  }

  const normalizedCountries = countries
    .map(normalizeCountry)
    .filter(country => /^[A-Z]{3}$/.test(country.cca3));

  return normalizedCountries.sort((a, b) =>
    a.name.common.localeCompare(b.name.common, 'pl')
  );
}

export async function getCountryByCode(code) {
  const countryCode = code.toUpperCase();

  if (!/^[A-Z]{3}$/.test(countryCode)) {
    throw new Error('Nieprawidłowy kod państwa.');
  }

  const countries = await getAllCountries();

  const country = countries.find(
    country => country.cca3 === countryCode
  );

  if (!country) {
    throw new Error('Nie znaleziono państwa.');
  }

  return country;
}

export function getLanguages(country) {
  if (!country.languages || Object.keys(country.languages).length === 0) {
    return 'Brak danych';
  }

  return Object.values(country.languages).join(', ');
}

export function getCurrencies(country) {
  if (!country.currencies || Object.keys(country.currencies).length === 0) {
    return 'Brak danych';
  }

  return Object.values(country.currencies)
    .map(currency => currency.name || currency)
    .join(', ');
}

export function formatNumber(value) {
  if (value === undefined || value === null) {
    return 'Brak danych';
  }

  return new Intl.NumberFormat('pl-PL').format(value);
}