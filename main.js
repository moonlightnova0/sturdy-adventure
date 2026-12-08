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
const secondAnimal = cleanAndCap(words.get('animal-2'));

const answer = cleanAndCap(words.get('answer'));
const conjunction = answer === 'Yes' ? 'and' : 'but';

// The string containing HTML and text which will populate the story.html page
const story = `<p>Last night, my friend <span class="word" title="id: person-name">${personName}</span> and I decided to try the newest [Adjective] restaurant in [City or Town]. When we walked in, the host was wearing a [Color] [Article of Clothing] and juggling [Plural Noun].</p>

<p>We were seated at a table right next to a [Adjective] [Animal]. Our waiter walked over, [Verb ending in -ed] loudly, and handed us menus written entirely in [Language].</p>

<p>For an appetizer, we ordered the deep-fried [Food] covered in [Liquid]. It tasted like [Adjective] [Plural Noun], so we fed the rest to the [Animal] under the table.</p>

<p>For the main course, I ordered the chef’s special: [Number] pounds of [Adjective] [Meat or Vegetable] served on a giant [Noun]. When it arrived, it was still [Verb ending in -ing]!</p>

<p>To make matters worse, when the bill came, it cost $[Number]! Instead of paying, we jumped out the [Noun], hopped onto our [Type of Vehicle], and drove away [Adverb]. We will definitely be leaving a [Number]-star review!</p>`

// Grabbing the title element
const title = document.getElementById('title');
// Populating the title element with text
title.innerHTML = `title here`;

// Grabbing the story element
const storyEl = document.getElementById('story');
// Populating the story element with the value of the story variable
storyEl.innerHTML = story;

// Grabbing the moral-message element
const moralMessage = document.getElementById('moral-message');
// Populating the moral-message element with text
moralMessage.innerHTML = `<span class="italics" title="id: message">"${message}"</span>`;





