const LOCALES = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };

export function converterData(valor) {
  if (!valor) return null;
  if (valor instanceof Date) return valor;
  if (typeof valor.toDate === 'function') return valor.toDate();

  const data = new Date(valor);
  return Number.isNaN(data.getTime()) ? null : data;
}

export function formatarMoeda(valor, language = 'pt') {
  return new Intl.NumberFormat(LOCALES[language] || LOCALES.pt, {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(valor) || 0);
}

export function formatarData(valor) {
  const data = converterData(valor);
  if (!data) return '-';

  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');

  return `${dia}/${mes}/${data.getFullYear()}`;
}

export function parseData(texto) {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(texto || '').trim());
  if (!partes) return null;

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);
  const data = new Date(ano, mes - 1, dia, 12, 0, 0);

  if (
    data.getFullYear() !== ano ||
    data.getMonth() !== mes - 1 ||
    data.getDate() !== dia
  ) {
    return null;
  }

  return data;
}

export function mascaraData(texto) {
  const numeros = String(texto || '').replace(/\D/g, '').slice(0, 8);

  if (numeros.length <= 2) return numeros;
  if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;

  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
}

// Converte o que a pessoa digitou em número: aceita "12", "12,50", "12.50",
// "1.234,50", "1,234.50" e "R$ 12,50". Retorna NaN se não for um valor válido.
export function parseValor(texto) {
  let t = String(texto ?? '')
    .replace(/R\$/gi, '')
    .replace(/\s/g, '');

  if (!t || !/^\d[\d.,]*$/.test(t)) return NaN;

  const ultimaVirgula = t.lastIndexOf(',');
  const ultimoPonto = t.lastIndexOf('.');

  if (ultimaVirgula !== -1 && ultimoPonto !== -1) {
    // O separador que aparece por último é o decimal; o outro é de milhar.
    const decimal = ultimaVirgula > ultimoPonto ? ',' : '.';
    const milhar = decimal === ',' ? '.' : ',';
    t = t.split(milhar).join('').replace(decimal, '.');
  } else if (ultimaVirgula !== -1) {
    // Só vírgula: decimal (padrão brasileiro). Mais de uma vírgula é inválido.
    if (t.indexOf(',') !== ultimaVirgula) return NaN;
    t = t.replace(',', '.');
  } else if (ultimoPonto !== -1) {
    // Só ponto: "1.234" ou "1.234.567" são milhar; "12.5" / "12.50" são decimal.
    const ehMilhar = /^\d{1,3}(\.\d{3})+$/.test(t);
    t = ehMilhar ? t.split('.').join('') : t;
    if ((t.match(/\./g) || []).length > 1) return NaN;
  }

  const numero = Number(t);
  return Number.isFinite(numero) ? numero : NaN;
}

// Confere se "AAAA-MM-DD" é uma data que existe de verdade (rejeita 2026-13-45).
export function dataISOValida(texto) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(texto || '').trim());
  if (!partes) return false;

  const ano = Number(partes[1]);
  const mes = Number(partes[2]);
  const dia = Number(partes[3]);
  const data = new Date(ano, mes - 1, dia, 12, 0, 0);

  return (
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia
  );
}