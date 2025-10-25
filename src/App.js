import React, { useState, useEffect } from 'react';
import { initialPets } from './data/initialData';
import { 
  addNewAnimal, 
  getFavoritePets, 
  changeCatBreed, 
  countAnimalsByType, 
  checkPalindromeNames 
} from './utils/animalUtils';
import AnimalList from './components/AnimalList';
import AnimalControls from './components/AnimalControls';
import AnimalStats from './components/AnimalStats';
import UtilsDemo from './components/UtilsDemo';

const App = () => {
  const [pets, setPets] = useState(initialPets);
  const [favoritePets, setFavoritePets] = useState([]);
  const [animalCount, setAnimalCount] = useState({});
  const [palindromeResults, setPalindromeResults] = useState([]);

  // Load data awal
  useEffect(() => {
    updateDerivedData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pets]);

  const updateDerivedData = () => {
    setFavoritePets(getFavoritePets(pets, 'asc'));
    setAnimalCount(countAnimalsByType(pets));
    setPalindromeResults(checkPalindromeNames(pets));
  };

  const handleAddAnimal = () => {
    setPets(addNewAnimal(pets));
  };

  const handleSortFavorites = (order) => {
    setFavoritePets(getFavoritePets(pets, order));
  };

  const handleChangeCatBreed = () => {
    setPets(changeCatBreed(pets));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ color: '#2c3e50', textAlign: 'center' }}>🐾 Management Hewan Peliharaan Esa</h1>
      
      <AnimalList pets={pets} favoritePets={favoritePets} />
      <AnimalControls 
        onAddAnimal={handleAddAnimal}
        onSortFavorites={handleSortFavorites}
        onChangeCatBreed={handleChangeCatBreed}
      />
      <AnimalStats animalCount={animalCount} palindromeResults={palindromeResults} />
      <UtilsDemo />
    </div>
  );
};

export default App;