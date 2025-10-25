import React, { useState } from 'react';
import { sumEvenNumbers } from '../utils/numberUtils';
import { checkAnagram } from '../utils/stringUtils';
import { formatJSON } from '../utils/jsonUtils';

const UtilsDemo = () => {
  const [anagramResult, setAnagramResult] = useState('');
  const [formattedData, setFormattedData] = useState(null);

  const handleCheckAnagram = () => {
    const str1 = document.getElementById('str1').value || 'kucing';
    const str2 = document.getElementById('str2').value || 'cukung';
    const result = checkAnagram(str1, str2);
    setAnagramResult(result);
  };

  const handleFormatJSON = () => {
    const result = formatJSON();
    setFormattedData(result);
  };

  // Hitung bilangan genap sekali saat render
  const numbers = [15, 18, 3, 9, 6, 2, 12, 14];
  const { evens, sum } = sumEvenNumbers(numbers);

  return (
    <div>
      <section style={{ marginTop: '30px' }}>
        <h2>7. Penjumlahan Bilangan Genap</h2>
        <p><strong>Array:</strong> [15, 18, 3, 9, 6, 2, 12, 14]</p>
        <p><strong>Bilangan genap:</strong> [{evens.join(', ')}]</p>
        <p><strong>Hasil penjumlahan:</strong> {sum}</p>
      </section>

      <section style={{ marginTop: '30px' }}>
        <h2>8. Cek Anagram</h2>
        <p>{anagramResult}</p>
        <div style={{ marginBottom: '10px' }}>
          <input 
            type="text" 
            id="str1" 
            placeholder="Kata pertama" 
            style={{ marginRight: '10px', padding: '5px' }}
          />
          <input 
            type="text" 
            id="str2" 
            placeholder="Kata kedua" 
            style={{ marginRight: '10px', padding: '5px' }}
          />
        </div>
        <button onClick={handleCheckAnagram} style={buttonStyle}>
          Cek Anagram
        </button>
      </section>

      <section style={{ marginTop: '30px' }}>
        <h2>9. Data Format JSON</h2>
        <button onClick={handleFormatJSON} style={buttonStyle}>
          Tampilkan Data Format
        </button>
        {formattedData && (
          <pre style={{ backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '5px', marginTop: '10px' }}>
            {JSON.stringify(formattedData, null, 2)}
          </pre>
        )}
      </section>
    </div>
  );
};

const buttonStyle = {
  padding: '10px 15px',
  backgroundColor: '#4CAF50',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

export default UtilsDemo;