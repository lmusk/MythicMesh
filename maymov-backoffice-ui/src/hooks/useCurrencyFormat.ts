const format = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'decimal',
    minimumFractionDigits: 2
  }).format(value);
};

const currencyFormat = (value: number | null | undefined) => {
  return value != null ? format(value) : '-';
};

export default currencyFormat;
