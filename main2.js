// Grab values from the submitted form in the URL
const words = new URLSearchParams(window.location.search);

// Cleans up and capitalizes the names of the animals
function cleanAndCap (str){
  if(!str) return null;
  let temp = str.trim();
  return temp[0].toUpperCase() + temp.substring(1);
}

// Assigning the variables with values used in the story
const firstAnimal= cleanAndCap(words.get('animal-1'));
const secondAnimal = cleanAndCap(words.get('animal-2'));

const answer = cleanAndCap(words.get('answer'));
const conjunction = answer === 'Yes' ? 'and' : 'but';

const speed = words.get('speed');
const adj1 = words.get('adj-1');

const thirdAnimal = cleanAndCap(words.get('animal-3'));
const quote = words.get('quote');

const verb1 = words.get('verb-1');
const num1 = words.get('num-1');
const message = words.get('message');

const animals = words.get('animal');

let animalList = [];
let lastIndex = 0;
// converts the animals input into a list (split by \n)
for (let i = 0; i < animals.length; i++) {
  let char = animals[i];
  if (char == '\n') {
    animalList.push(cleanAndCap(animals.substring(lastIndex, i)));
    lastIndex = i + 1;
  }
  
}
animalList.push(animals.substring(lastIndex));


if (animalList.length != 3) {
  alert('Please provide 3 animals'); // Shows the message to the user
  window.history.back(); // Sends them right back to the form page
} else if (verb1.slice(-3) != 'ing'){
  alert('verb has to end with -ing'); // Shows the message to the user
  window.history.back(); // Sends them right back to the form page
}

// The string containing HTML and text which will populate the story.html page
const story = `After following the map for hours, <span class="word" title="id: person-name">${personName}</span> and their friend finally arrived at the secret location.</p>

<p>There, underneath a giant <span class="word" title="id: person-name">${color}</span> tree, sat an enormous treasure chest!</p>

<p>But there was one problem: a very <span class="word" title="id: person-name">${adjective}</span> monster was guarding it.</p>

<p>"Nobody can open this chest unless they make me <span class="word" title="id: person-name">${emotion}</span>!" growled the monster.</p>

<p>The friends thought carefully.</p>

<p>Then <span class="word" title="id: person-name">${personName}</span> pulled out a <span class="word" title="id: person-name">${object}</span> and decided to <span class="word" title="id: person-name">${verb}</span> with their <span class="word" title="id: person-name">${body-part}</span>.</p>`;

// Grabbing the title element
const title = document.getElementById('title');
// Populating the title element with text
title.innerHTML = `The <span class="word" title="id: animal-1">${animalList[0]}</span> And The  <span class="word" title="id: animal-2">${animalList[1]}</span>`;

// Grabbing the story element
const storyEl = document.getElementById('story');
// Populating the story element with the value of the story variable
storyEl.innerHTML = story;

// Grabbing the moral-message element
const moralMessage = document.getElementById('moral-message');
// Populating the moral-message element with text
moralMessage.innerHTML = `<span class="italics" title="id: message">"${message}"</span>`;







// "Nobody can open this chest unless they make me <span class="word" title="id: person-name">${emotion}</span>!" growled the monster.

// The friends thought carefully.

// Then <span class="word" title="id: person-name">${personName}</span> pulled out a <span class="word" title="id: person-name">${object}</span> and decided to <span class="word" title="id: person-name">${verb}</span> with their <span class="word" title="id: person-name">${body-part}</span>.

// The monster burst out laughing!

// It laughed so hard that it accidentally spilled <span class="word" title="id: person-name">${liquid}</span> all over the treasure chest.

// CLICK!

// The chest opened!

// Inside, they found...

// A lifetime supply of <span class="word" title="id: person-name">${food}</span>!

// "All that work for THIS?!" shouted <span class="word" title="id: person-name">${personName}</span>.

// But then they noticed a tiny note at the bottom of the chest.

// It read:

// "Congratulations! You have found the REAL treasure: friendship, adventure, and a lifetime supply of snacks!"

// And so, the two friends returned home as heroes... and immediately started planning their next adventure.

// THE END!