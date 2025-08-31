const vowelCounterRegEx = (str) => str.match(/[aeiou]/gi)?.length || 0;

const vowelCounterLoop = (str) => {
  const vowels = ["a", "e", "i", "o", "u"];

  let count = 0;
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) count++;
  }

  return count;
};

console.log(vowelCounterRegEx("How are you?"));
console.log(vowelCounterLoop("How are you?"));
