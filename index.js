// index.js
// implement drag-and-drop sorting of items into categories, with feedback on correctness

const itemBank = document.getElementById("itemBank");
const dropZones = Array.from(document.querySelectorAll(".drop-zone"));
const draggables = Array.from(document.querySelectorAll(".draggable"));
const checkBtn = document.getElementById("checkBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");

// mapping of item names to their correct category for validation
const correctCategoryByItem = {
	Sun: "Producers",
	Tree: "Producers",
	Grass: "Producers",
	Rabbit: "Primary Consumers",
	Fox: "Secondary Consumers",
	Hawk: "Secondary Consumers",
	Mushroom: "Decomposers",
};

// feedback messages for each item when placed correctly or incorrectly
const FEEDBACK = {
	sun: {
		ok: "Sun - Correct! The sun is the nonliving energy source that powers all producers.",
		bad: "Sun - The sun is the original energy source; it belongs with Producers (as the nonliving energy input).",
	},
	tree: {
		ok: "Tree - Correct! Trees use photosynthesis to convert sunlight into food.",
		bad: "Tree - Trees photosynthesize; they are Producers.",
	},
	grass: {
		ok: "Grass - Correct! Grass is a producer that converts sunlight into chemical energy.",
		bad: "Grass - Grass photosynthesizes; it is a Producer.",
	},
	rabbit: {
		ok: "Rabbit - Correct! Rabbits eat plants, making them Primary Consumers.",
		bad: "Rabbit - Rabbits eat grass and plants, so they are Primary Consumers.",
	},
	fox: {
		ok: "Fox - Correct! Foxes eat rabbits and other animals, making them Secondary Consumers.",
		bad: "Fox - Foxes eat primary consumers like rabbits; they are Secondary Consumers.",
	},
	hawk: {
		ok: "Hawk - Correct! Hawks prey on rabbits and other small animals; Secondary Consumers.",
		bad: "Hawk - Hawks eat primary consumers; they are Secondary Consumers.",
	},
	mushroom: {
		ok: "Mushroom - Correct! Mushrooms are decomposers that break down dead organic matter.",
		bad: "Mushroom - Mushrooms break down dead organisms; they are Decomposers.",
	},
};

let draggedItem = null;
// add event listeners for drag-and-drop functionality on items and drop zones
draggables.forEach((item) => {
	item.addEventListener("dragstart", () => {
		draggedItem = item;
		item.classList.add("dragging");
	});

	item.addEventListener("dragend", () => {
		item.classList.remove("dragging");
	});
});
// add event listeners to drop zones to handle dragover, dragenter, dragleave, and drop events
dropZones.forEach((zone) => {
	zone.addEventListener("dragover", (event) => {
		event.preventDefault();
	});

	zone.addEventListener("dragenter", () => {
		zone.classList.add("active");
	});

	zone.addEventListener("dragleave", () => {
		zone.classList.remove("active");
	});

	zone.addEventListener("drop", (event) => {
		event.preventDefault();
		zone.classList.remove("active");
		if (!draggedItem) {
			return;
		}
		zone.appendChild(draggedItem);
		draggedItem = null;
	});
});
// allow dropping items back into the item bank to reset their placement
itemBank.addEventListener("dragover", (event) => {
	event.preventDefault();
});

itemBank.addEventListener("drop", (event) => {
	event.preventDefault();
	if (!draggedItem) {
		return;
	}
	itemBank.appendChild(draggedItem);
	draggedItem = null;
});

// helper function to get the category placement of an item based on its current location in the DOM
function getItemPlacement(itemName) {
	const item = document.querySelector(`[data-item="${itemName}"]`);
	if (!item) {
		return "";
	}

	const zone = item.closest(".drop-zone");
	return zone ? zone.dataset.category : "";
}
// helper function to check if all items have been placed into a category (not left in the item bank)
function allItemsPlaced() {
	return Object.keys(correctCategoryByItem).every((itemName) => getItemPlacement(itemName));
}

// add event listener to the "Check My Model" button to validate the user's placements and provide feedback
checkBtn.addEventListener("click", () => {
	if (!allItemsPlaced()) {
		result.className = "bad";
		result.textContent = "Place all 7 items into a category box first.";
		return;
	}

	let correctCount = 0;
	const detailLines = [];

	Object.entries(correctCategoryByItem).forEach(([item, expectedCategory]) => {
		const actualCategory = getItemPlacement(item);
		const key = item.toLowerCase();
		if (actualCategory === expectedCategory) {
			correctCount += 1;
			detailLines.push(FEEDBACK[key].ok);
		} else {
			detailLines.push(FEEDBACK[key].bad);
		}
	});

	if (correctCount === 7) {
		result.className = "good";
		result.textContent = `Excellent! Your ecosystem model is correct (7/7).\n\n${detailLines.join("\n")}`;
		return;
	}

	result.className = "bad";
	result.textContent = `You got ${correctCount}/7 correct.\n\n${detailLines.join("\n")}`;
});

// add event listener to the "Reset" button to move all items back to the item bank and clear feedback
resetBtn.addEventListener("click", () => {
	draggables.forEach((item) => {
		itemBank.appendChild(item);
	});
	result.className = "";
	result.textContent = "";
});
