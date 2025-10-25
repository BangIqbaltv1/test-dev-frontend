import React from 'react';

const AnimalControls = ({ 
  onAddAnimal, 
  onSortFavorites, 
  onChangeCatBreed 
}) => {
  const buttonStyle = {
    padding: '10px 15px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    margin: '5px'
  };

  return (
    <section style={{ marginTop: '30px' }}>
      <h2>Kontrol Management</h2>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button onClick={onAddAnimal} style={buttonStyle}>
          2. Tambah Badak Jawa
        </button>
        <button onClick={() => onSortFavorites('asc')} style={buttonStyle}>
          3. Urutkan Kesayangan (A-Z)
        </button>
        <button onClick={() => onSortFavorites('desc')} style={buttonStyle}>
          3. Urutkan Kesayangan (Z-A)
        </button>
        <button onClick={onChangeCatBreed} style={buttonStyle}>
          4. Ubah Ras Kucing
        </button>
      </div>
    </section>
  );
};

export default AnimalControls;