// 7. Fungsi jumlah bilangan genap
export const sumEvenNumbers = (numbers) => {
  const evens = numbers.filter(num => num % 2 === 0);
  const sum = evens.reduce((acc, num) => acc + num, 0);
  return { evens, sum };
};