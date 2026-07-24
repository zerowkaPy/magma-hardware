export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('ua-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return new Intl.DateTimeFormat('ua-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(dateString));
};

export const getCategoryName = (category: string): string => {
  const map: Record<string, string> = {
    gpu: 'Відеокарти',
    cpu: 'Процесори',
    motherboard: 'Материнські плати',
    ram: 'Оперативна пам\'ять',
    storage: 'Накоричувачі SSD/HDD',
    cooling: 'Системи охолодження',
    power: 'Блоки живлення',
    case: 'Корпуса',
    prebuilt: 'Готові ПК',
    peripherals: 'Переферія',
  };
  return map[category] || category;
};