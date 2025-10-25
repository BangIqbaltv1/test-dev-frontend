import React from 'react';

const AnimalList = ({ pets, favoritePets }) => {
  return (
    <div>
      <section>
        <h2>1. Data Hewan Peliharaan</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
          {pets.map((pet, index) => (
            <div key={index} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
              <h3>{pet.nama}</h3>
              <p><strong>Jenis:</strong> {pet.jenis}</p>
              <p><strong>Ras:</strong> {pet.ras}</p>
              <p><strong>Karakteristik:</strong> {pet.karakteristik}</p>
              <p><strong>Kesayangan:</strong> {pet.kesayangan ? '✅' : '❌'}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: '30px' }}>
        <h2>3. Hewan Kesayangan Esa</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
          {favoritePets.map((pet, index) => (
            <div key={index} style={{ border: '1px solid #4CAF50', padding: '15px', borderRadius: '8px', backgroundColor: '#f0fff0' }}>
              <h3>{pet.nama} ❤️</h3>
              <p><strong>Jenis:</strong> {pet.jenis}</p>
              <p><strong>Ras:</strong> {pet.ras}</p>
              <p><strong>Karakteristik:</strong> {pet.karakteristik}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AnimalList;