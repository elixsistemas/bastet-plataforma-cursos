function parseDataBR(valor) {
  if (!valor || typeof valor !== 'string') {
    return null;
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    const [ano, mes, dia] = valor.split('-').map(Number);
    const data = new Date(Date.UTC(ano, mes - 1, dia));

    if (
      Number.isNaN(data.getTime()) ||
      data.getUTCDate() !== dia ||
      data.getUTCMonth() !== mes - 1 ||
      data.getUTCFullYear() !== ano
    ) {
      return null;
    }

    return valor;
  }

  const partes = valor.split('/');
  if (partes.length !== 3) {
    return null;
  }

  const [dia, mes, ano] = partes.map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia));

  if (
    Number.isNaN(data.getTime()) ||
    data.getUTCDate() !== dia ||
    data.getUTCMonth() !== mes - 1 ||
    data.getUTCFullYear() !== ano
  ) {
    return null;
  }

  return `${String(ano).padStart(4, '0')}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}

function formatarDataBR(data) {
  if (typeof data === 'string') {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  }

  return new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'UTC',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(data);
}

module.exports = {
  parseDataBR,
  formatarDataBR
};
