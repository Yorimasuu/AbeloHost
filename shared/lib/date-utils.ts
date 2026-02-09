export const formatFullDate = (date: Date = new Date(), locale: string = 'en-US'): string => {
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export const formatShortDate = (date: Date = new Date()): string => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
};

export const formatDateTime = (date: Date = new Date(), locale: string = 'en-US'): string => {
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDateRu = (date: Date = new Date()): string => {
  const day = date.getDate();
  const month = date.toLocaleString('ru-RU', { month: 'long' });
  const year = date.getFullYear();
  return `${day} ${month} ${year} г.`;
};

export const getYear = (date: Date = new Date()): number => {
  return date.getFullYear();
};
