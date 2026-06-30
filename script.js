function analyzeSentence(sentence) {
  const vowels = "aeiouAEIOU";
  let length = 0; // counter 1: total characters
  let words = 1; // counter 2: words. Start at 1 because N words = N-1 spaces
  let vowelCount = 0; // counter 3: vowels

  for (let i = 0; i < sentence.length; i++) {
    let char = sentence[i];
    
    if (char === '.') { 
        // stop when we hit the final point
      break; 
    }
    
    length++;
     // count every character before the '.'

    if (char === ' ') { 
      words++; 
      // new word = new space
    }

    if (vowels.includes(char)) { 
      vowelCount++; 
      // count vowels a,e,i,o,u both cases
    }
  }

  console.log("Length of sentence:", length);
  console.log("Number of words:", words);
  console.log("Number of vowels:", vowelCount);
}