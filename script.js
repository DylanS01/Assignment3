"use strict"; //what is this

/*
 * Animal Adoption Board
 *
 * Complete the five TODO sections below, in order.
 *
 * The TODOs depend on each other, so some of them can't be fully tested
 * until a later TODO is complete. Each TODO has a note that tells you
 * what to expect when you test it.
 *
 * EXTRA CREDIT: If you build any extra credit features, list them here
 * (see README.md). Features that are not listed here will not be graded.
 *
 *   -
 *   -
 */

// ------------------------------------
// Animal Data
// ------------------------------------

const animals = [
	{ id: 1, name: "Luna", species: "cat", age: 3, adopted: false },
	{ id: 2, name: "Biscuit", species: "dog", age: 7, adopted: true },
	{ id: 3, name: "Pepper", species: "cat", age: 1, adopted: true },
	{ id: 4, name: "Moose", species: "dog", age: 5, adopted: false },
	{ id: 5, name: "Charly", species: "dog", age: 4, adopted: false },
	{ id: 6, name: "Bill", species: "cat", age: 0.5, adopted: true },
	{ id: 7, name: "Chompers", species: "rabbit", age: 0.5, adopted: false },
	{ id: 8, name: "Beowulf", species: "dog", age: 7, adopted: true },
];

// What the user currently wants to see. The page controls change these.
let activeFilter = "all";
let activeSort = "default";

// ------------------------------------
// Display Animals
// ------------------------------------

function displayAnimals(animalArray) {
	const animalList = document.querySelector("#animal-list");
	animalList.innerHTML = "";
	if (animalArray.length === 0) {
		const emptyMessage = document.createElement("p");
		emptyMessage.textContent = "There are no animals to show.";
		emptyMessage.classList.add("empty-message");
		animalList.appendChild(emptyMessage);
		return;
	}
	animalArray.forEach(function(animal){
		const card = document.createElement("div");
		card.classList.add("animal-card");
		if (animal.adopted){
			card.classList.add("adopted");
		};
		const nameElement = document.createElement("div");
		nameElement.textContent = animal.name;
		const speciesElement = document.createElement("div");
		speciesElement.textContent = `Species: ${animal.species}`; // $ escapes the string so we can use a variable
		const ageElement = document.createElement("div");
		ageElement.textContent = `Age: ${animal.age}`;
		// The ? statements are if statements that are done inline to based on the bool value of animal.adopted.
		// It decides which status to display.
		const statusElement = document.createElement("div");
		statusElement.textContent = animal.adopted ? "Adopted" : "Available";
		const actionButton = document.createElement("button");
		actionButton.textContent = animal.adopted ? "Return" : "Adopt";
		// when the click listener callback runs it knows which
		// animal to change because we are looped through the animalarray
		// and so toggleadoption takes in the animal were in the loop of
		// thats how it knows which animal to change
		actionButton.addEventListener("click", function(){
			toggleAdoption(animal.id);
		});
		card.append(nameElement, speciesElement, ageElement, statusElement, actionButton);
		animalList.appendChild(card); // card added to list
	});
}
	/*
	 * TODO #1: Display the animal cards.
	 *
	 *
	 * 1. Create an element for the card and add the "animal-card" class.
	 * 2. If the animal is adopted, also add the "adopted" class.
	 * 3. Create elements showing its name, species, age, and status
	 *    ("Available" or "Adopted"). X
	 * 4. Create a button labeled "Adopt" or "Return".
	 * 5. Add a click listener to the button. Its callback should call
	 *    toggleAdoption() and pass the animal's id. X
	 * 6. Append the completed card to animalList. X
	 *
	 * Required comment: above your click listener, explain in your own words
	 * WHEN its callback runs, and HOW it knows which animal to change. X
	 *
	 * Note: When this TODO is complete, the eight cards will appear when you
	 * refresh the page. Clicking the buttons won't do anything yet. They
	 * start working after TODOs #2 and #3 are complete.
	 */

// ------------------------------------
// Adopt or Return an Animal
// ------------------------------------

function toggleAdoption(animalId) {
	const animal = animals.find(function(testAnimal){
		return testAnimal.id === animalId; // testing if the ids match
	});
	animal.adopted = !animal.adopted;
	updateDisplay();
}

	/*
	 * TODO #2: Toggle the animal's adoption status.
	 *
	 * 1. Use find() to locate the animal whose id matches animalId.
	 * 2. If there is no matching animal, return from the function.
	 * 3. Change adopted to the opposite of its current value.
	 * 4. Call updateDisplay() to redraw the current view.
	 *
	 * Note: updateDisplay() is empty until you complete TODO #3. Until then,
	 * clicking a button changes the animal's adopted value, but the page
	 * won't redraw, so it will look like nothing happened.
	 */

// ------------------------------------
// Filter, Sort, and Update
// ------------------------------------

function updateDisplay() {
	let animalsCopy = animals.slice();
	if (activeFilter === "available") {
		animalsCopy = animalsCopy.filter(function (animal) {
			return animal.adopted === false;
		});
	};
	if (activeFilter === "adopted") {
		animalsCopy = animalsCopy.filter(function (animal) {
			return animal.adopted === true;
		});
	};
	if (activeSort === "name") {
		animalsCopy.sort(function (a, b) {
			return a.name.localeCompare(b.name);
		});
	};
	if (activeSort === "age") {
		animalsCopy.sort(function (a, b) {
			return a.age - b.age;
			// we are sorting the copy instead of the original because
			// we do not want to modify our original data nad change it
		});
	};
	displayAnimals(animalsCopy);
	updateCount();
}

	/*
	 * TODO #3: Prepare the animals the user wants to see.
	 *
	 * 1. Begin with a copy of the animals array (use slice()). X
	 * 2. If activeFilter is "available", use filter() to keep animals
	 *    whose adopted value is false. X
	 * 3. If activeFilter is "adopted", use filter() to keep animals
	 *    whose adopted value is true. X
	 * 4. If activeSort is "name", sort the result alphabetically by name.
	 * 5. If activeSort is "age", sort the result from youngest to oldest.
	 * 6. Pass the finished array to displayAnimals(). X
	 * 7. Call updateCount(). X
	 *
	 * Required comment: explain in your own words why you sort a copy
	 * instead of sorting the animals array itself. X
	 *
	 * Note: When this TODO is complete, the Adopt and Return buttons will
	 * work. The filter buttons and sort menu won't do anything until TODO #5
	 * is complete, because nothing changes activeFilter or activeSort yet. X
	 */

// ------------------------------------
// Available Count
// ------------------------------------

function updateCount() {
	const animalCountPara = document.querySelector("#animal-count");
	const availableAnimals = animals.filter(function(animal){
		return !animal.adopted; // get available animals who are not adopted
	});
	animalCountPara.textContent = `${availableAnimals.length} out of ${animals.length} animals are available for adoption`;
	// using $ to insert variables into string, compare to total length of animals array
}

	/*
	 * TODO #4: Show how many animals are still available.
	 *
	 * 1. Select the #animal-count paragraph. X
	 * 2. Use filter() on the full animals array (not just the visible
	 *    cards) to find the animals that are not adopted. X
	 * 3. Set the paragraph's textContent to a message like:
	 *
	 *      4 of 8 animals are available for adoption. X
	 *
	 *    Calculate both numbers. Do not type 4 or 8 directly. X
	 *
	 * Note: When this TODO is complete, the message appears when the page
	 * opens and changes every time an animal is adopted or returned. X
	 */

// ------------------------------------
// Page Controls
// ------------------------------------

const allButton = document.querySelector("#show-all");
const availableButton = document.querySelector("#show-available");
const adoptedButton = document.querySelector("#show-adopted");
const sortSelect = document.querySelector("#sort-animals");

allButton.addEventListener("click", function(){
	activeFilter = "all";
	updateDisplay();
});
availableButton.addEventListener("click", function(){
	activeFilter = "available";
	updateDisplay();
});
adoptedButton.addEventListener("click", function(){
	activeFilter = "adopted";
	updateDisplay();
});
sortSelect.addEventListener("change", function(){
	activeSort = sortSelect.value; //sortselect value copied into active sort
	updateDisplay();
});

/*
 * TODO #5: Connect the controls to updateDisplay().
 *
 * Add click listeners to the three filter buttons. Each callback should set
 * activeFilter to "all", "available", or "adopted", then call
 * updateDisplay(). X
 *
 * Add a change listener to sortSelect. Its callback should copy
 * sortSelect.value into activeSort, then call updateDisplay(). X
 *
 * Note: When this TODO is complete, every part of the app should work.
 * Go back and test the filter and sort code you wrote in TODO #3.
 */

// Display the original list and the count when the page first opens.
displayAnimals(animals);
updateCount();