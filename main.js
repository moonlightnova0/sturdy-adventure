// Grab values from the submitted form in the URL
const words = new URLSearchParams(window.location.search);

// Cleans up and capitalizes the names of the animals
function cleanAndCap (str){
  if(!str) return null;
  let temp = str.trim();
  return temp[0].toUpperCase() + temp.substring(1);
}

// Assigning the variables with values used in the story
const personName = cleanAndCap(words.get('person-name'));
const adjective = cleanAndCap(words.get('adj-1'));
const animal = cleanAndCap(words.get('animal'));
const place = cleanAndCap(words.get('place'));
const food = cleanAndCap(words.get('food'));
const verb = cleanAndCap(words.get('verb'));
const sillyWord = cleanAndCap(words.get('silly-word'));
const number = cleanAndCap(words.get('num-2'));
const noun = cleanAndCap(words.get('noun-pl'));
const object = cleanAndCap(words.get('object'));

// reject if verb is invalid
if (verb.slice(-3) != 'ing') {
  window.location.replace('index.html');
  alert(`The verb "${verb}" does not end with "ing". Please go back and enter a verb that ends with "ing".`);
}

// The string containing HTML and text which will populate the story.html page
const story = `One day, <span class="word" title="id: person-name">${personName}</span> and their best friend were walking through a(n) <span class="word" title="id: adj-1">${adjective}</span> forest when they spotted a strange <span class="word" title="id: animal">${object}</span> sticking out of the ground.</p>

<p>They dug it up and discovered an ancient treasure map!</p>

<p>The map showed a secret location near <span class="word" title="id: person-name">${place}</span>, guarded by a giant <span class="word" title="id: person-name">${animal}</span>.</p>

<p>"Wow!" shouted <span class="word" title="id: person-name">${personName}</span>. "We have to find this treasure!"</p>

<p>They packed some <span class="word" title="id: person-name">${food}</span>, grabbed their supplies, and started <span class="word" title="id: person-name">${verb}</span> toward the location.</p>

<p>Suddenly, a mysterious voice shouted, "<span class="word" title="id: person-name">${sillyWord}</span>!"</p>

<p>They turned around and saw a strange creature holding a sign that said:</p>

<p>"To find the treasure, you must collect <span class="word" title="id: person-name">${number}</span> <span class="word" title="id: person-name">${noun}</span>!"</p>

<p>The friends looked at each other. Their adventure had officially begun!</p>`

// Grabbing the title element
const title = document.getElementById('title');
// Populating the title element with text
title.innerHTML = `The Mysterious Map`;

// Grabbing the story element
const storyEl = document.getElementById('story');
// Populating the story element with the value of the story variable
storyEl.innerHTML = story;





















