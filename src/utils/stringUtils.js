// 8. Fungsi cek anagram
export const checkAnagram = (str1, str2) => {
  const normalize = str => 
    str.toLowerCase().replace(/[^a-z0-9]/gi, '').split('').sort().join('');
  
  const isAnagram = normalize(str1) === normalize(str2);
  return `"${str1}" dan "${str2}" ${isAnagram ? 'adalah' : 'bukan'} anagram`;
};