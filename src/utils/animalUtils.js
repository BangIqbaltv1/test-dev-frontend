// 2. Fungsi tambah hewan baru
export const addNewAnimal = (pets) => {
  const newAnimal = {
    jenis: 'Badak',
    ras: 'Jawa',
    nama: 'Rino',
    karakteristik: 'pekerja keras',
    kesayangan: true
  };
  return [...pets, newAnimal];
};

// 3. Fungsi ambil hewan kesayangan
export const getFavoritePets = (pets, order = 'asc') => {
  const favorites = pets.filter(pet => pet.kesayangan);
  return [...favorites].sort((a, b) => 
    order === 'asc' 
      ? a.nama.localeCompare(b.nama)
      : b.nama.localeCompare(a.nama)
  );
};

// 4. Fungsi ganti ras kucing
export const changeCatBreed = (pets) => {
  return pets.map(pet =>
    pet.ras === 'Persia' ? { ...pet, ras: 'Maine Coon' } : pet
  );
};

// 5. Fungsi hitung jumlah hewan per jenis
export const countAnimalsByType = (pets) => {
  return pets.reduce((acc, pet) => {
    acc[pet.jenis] = (acc[pet.jenis] || 0) + 1;
    return acc;
  }, {});
};

// 6. Fungsi cek palindrome
export const checkPalindromeNames = (pets) => {
  return pets.map(pet => ({
    nama: pet.nama,
    isPalindrome: pet.nama.toLowerCase() === pet.nama.toLowerCase().split('').reverse().join(''),
    length: pet.nama.length
  }));
};