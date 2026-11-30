// SpurEatic suggest page: checks the form and shows a message (nothing is actually sent anywhere)

const form = document.getElementById("suggest-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const restaurantInput = document.getElementById("restaurant");
const formStatus = document.getElementById("form-status");

// simple email check: something@something.something with no spaces
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// places we've already reviewed (add new reviews to this list too)
const reviewedPlaces = [
  { name: "Halls Chophouse", link: "reviews.html#halls" },
  { name: "Stoner's Pizza Joint", link: "reviews.html#stoners" },
  { name: "Nibl Dessert and Cafe", link: "reviews.html#nibl" },
  { name: "Moa", link: "reviews.html#moa" },
  { name: "Que Bueno", link: "reviews.html#que-bueno" },
  { name: "Kaminsky's Dessert Cafe", link: "reviews.html#kaminskys" },
  { name: "Hanabi Hibachi", link: "reviews.html#hanabi" }
];

// if they came from a search with no results, fill in the restaurant name for them
const params = new URLSearchParams(window.location.search);
const searchedPlace = params.get("restaurant");

if (searchedPlace) {
  restaurantInput.value = searchedPlace;
}

// common words that show up in lots of restaurant names (food types, "restaurant", "cafe", parts of town).
// They don't count toward a match, or "Pizza Hut" would match Stoner's Pizza Joint just for saying "pizza".
// Words are written without a final "s" because keyWords() takes that off ("desserts" becomes "dessert").
const commonWords = [
  "the", "a", "an", "and", "of", "at", "on",
  "restaurant", "cafe", "coffee", "dessert", "kitchen", "grill", "bar", "bbq", "house", "bistro", "eatery", "diner", "food",
  "pizza", "joint", "pizzeria", "chophouse", "steakhouse", "steak", "hibachi", "sushi", "japanese", "korean", "mexican",
  "columbia", "sc", "downtown", "main", "street", "st", "vista", "five", "point"
];

// lowercase, take out apostrophes and extra spaces so "stoners" matches "Stoner's"
function cleanText(text) {
  return text.toLowerCase().replace(/['’]/g, "").trim();
}

// breaks a name into its important words: "Stoner's Pizza Joint" becomes ["stoner"]
function keyWords(text) {
  const words = cleanText(text)
    .normalize("NFD").replace(/[̀-ͯ]/g, "") // "café" becomes "cafe"
    .split(/[^a-z0-9]+/);                             // split on spaces, dashes, "&", etc.

  const important = [];

  for (let word of words) {
    // take off a final "s" so "Kaminsky" matches "Kaminskys" and "Stoner" matches "Stoners"
    if (word.length > 3 && word.endsWith("s")) {
      word = word.slice(0, -1);
    }

    if (word !== "" && !commonWords.includes(word)) {
      important.push(word);
    }
  }

  return important;
}

// shows or clears the error under one field, returns true if the field is ok
function checkField(input, isOk, message) {
  const errorText = document.getElementById(input.id + "-error");

  if (isOk) {
    errorText.textContent = "";
    input.removeAttribute("aria-invalid");
  } else {
    errorText.textContent = message;
    input.setAttribute("aria-invalid", "true");
  }

  return isOk;
}

// returns the review we already did if the name matches one, otherwise null.
// It compares whole words, not letters: every important word they typed has to be a word in our review's name.
// "Halls" matches "Halls Chophouse", but "Samoan Kitchen" no longer matches "Moa" just because "samoan" has "moa" inside it.
function findReviewedPlace(restaurant) {
  const typedWords = keyWords(restaurant);

  // nothing specific left to compare, like "The Cafe" or just "Pizza"
  if (typedWords.length === 0) {
    return null;
  }

  for (const place of reviewedPlaces) {
    const placeWords = keyWords(place.name);

    const allWordsMatch = typedWords.every(function (word) {
      return placeWords.includes(word);
    });

    if (allWordsMatch) {
      return place;
    }
  }

  return null;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stops the page from reloading

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const restaurant = restaurantInput.value.trim();

  let emailMessage = "Please enter a valid email, like name@example.com.";
  if (email === "") {
    emailMessage = "Please enter your email.";
  }

  const nameOk = checkField(nameInput, name !== "", "Please enter your name.");
  const emailOk = checkField(emailInput, emailPattern.test(email), emailMessage);
  const restaurantOk = checkField(restaurantInput, restaurant !== "", "Please enter the restaurant's name.");

  // something is wrong: move the cursor to the first problem and stop
  if (!nameOk || !emailOk || !restaurantOk) {
    if (!nameOk) {
      nameInput.focus();
    } else if (!emailOk) {
      emailInput.focus();
    } else {
      restaurantInput.focus();
    }

    formStatus.textContent = "Please fix the fields marked above.";
    return;
  }

  // we already reviewed it, so send them to our review instead
  const reviewed = findReviewedPlace(restaurant);
  if (reviewed) {
    formStatus.innerHTML = "Good news! We've already reviewed " + reviewed.name + ". <a href=\"" + reviewed.link + "\">Read our review</a>.";
    return;
  }

  // everything looks good, so show a thank-you and clear the form
  formStatus.textContent = "Thanks, " + name + "! We added " + restaurant + " to our list of places to try. (This is a demo site, so your suggestion isn't actually sent anywhere.)";
  form.reset();
});
