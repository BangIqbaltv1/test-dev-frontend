import React from 'react';

const AnimalStats = ({ animalCount, palindromeResults }) => {
  return (
    <div>
      <section style={{ marginTop: '30px' }}>
        <h2>5. Jumlah Hewan per Jenis</h2>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          {Object.entries(animalCount).map(([jenis, count]) => (
            <div key={jenis} style={{ 
              padding: '10px 20px', 
              backgroundColor: '#f0f0f0', 
              borderRadius: '5px',
              border: '1px solid #ddd'
            }}>
              <strong>{jenis}:</strong> {count}
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: '30px' }}>
        <h2>6. Cek Nama Palindrome</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
          {palindromeResults.map((result, index) => (
            <div key={index} style={{ 
              padding: '10px', 
              backgroundColor: result.isPalindrome ? '#e0ffe0' : '#ffe0e0',
              borderRadius: '5px',
              border: '1px solid #ccc'
            }}>
              <strong>{result.nama}</strong> ({result.length} chars) 
              <br />
              {result.isPalindrome ? '✅ Palindrome' : '❌ Bukan Palindrome'}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AnimalStats;