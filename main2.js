// Grab values from the submitted form in the URL
const words = new URLSearchParams(window.location.search);

// Cleans up and capitalizes the names of the animals
function cleanAndCap (str){
  if(!str) return null;
  let temp = str.trim();
  return temp[0].toUpperCase() + temp.substring(1);
}

// Assigning the variables with values used in the story
const personName = cleanAndCap(words.get('person-name-2'));
const adjective1 = cleanAndCap(words.get('adj-2'));
const food = cleanAndCap(words.get('food-2'));
const verb = cleanAndCap(words.get('verb-2'));
const color = cleanAndCap(words.get('color'));
const emotion = cleanAndCap(words.get('emotion'));
const bodyPart = cleanAndCap(words.get('body-part'));
const object = cleanAndCap(words.get('object-2'));
const liquid = cleanAndCap(words.get('liquid'));
console.log(words.get('money'));
const moneyText = words.get('money') == 'on' ? 'There was also a $5 bill below the chest...' : '';

// reject if the verb is invalid
if (verb.slice(-3) != 'ing') {
  window.location.replace('index.html');
  alert(`The verb "${verb}" does not end with "ing". Please go back and enter a verb that ends with "ing".`);
}

// The string containing HTML and text which will populate the story.html page
const story = `
<p>After following the map for hours, <span class="word" title="id: person-name">${personName}</span> and their friend finally arrived at the secret location.</p>

<p>There, underneath a giant <span class="word" title="id: person-name">${color}</span> tree, sat an enormous treasure chest!</p>

<p>But there was one problem: a very <span class="word" title="id: person-name">${adjective1}</span> monster was guarding it.</p>

<p>"Nobody can open this chest unless they make me <span class="word" title="id: person-name">${emotion}</span>!" growled the monster.</p>

<p>The friends thought carefully.</p>

<p>Then <span class="word" title="id: person-name">${personName}</span> pulled out a <span class="word" title="id: person-name">${object}</span> and decided to <span class="word" title="id: person-name">${verb}</span> with their <span class="word" title="id: person-name">${bodyPart}</span>.</p>

<p>The monster burst out laughing!</p>

<p>It laughed so hard that it accidentally spilled <span class="word" title="id: person-name">${liquid}</span> all over the treasure chest.</p>

<p>CLICK!</p>

<p>The chest opened!</p>

<p>Inside, they found...</p>

<p>A lifetime supply of <span class="word" title="id: person-name">${food}</span>!</p>

<p>"All that work for THIS?!" shouted <span class="word" title="id: person-name">${personName}</span>.</p>

<p>But then they noticed a tiny note at the bottom of the chest.</p>

<p>It read:</p>

<p>"Congratulations! You have found the REAL treasure: friendship, adventure, and a lifetime supply of snacks!"</p>

<i>${moneyText}</i>

<p>And so, the two friends returned home as heroes... and immediately started planning their next adventure.</p>

<p>THE END!</p>
`;

// Grabbing the title element
const title = document.getElementById('title');
// Populating the title element with text
title.innerHTML = `The Hidden Treasure`;

// Grabbing the story element
const storyEl = document.getElementById('story');
// Populating the story element with the value of the story variable
storyEl.innerHTML = story;




