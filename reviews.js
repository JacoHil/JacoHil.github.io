// SpurEatic reviews page: search, filters, sorting, show more/less, and the random pick

// grab everything we need from the page
const reviews = document.querySelectorAll(".review");
const reviewSections = document.querySelectorAll("#restaurants, #cafes");
const searchBox = document.getElementById("search");
const typeFilter = document.getElementById("type-filter");
const cuisineFilter = document.getElementById("cuisine-filter");
const sortSelect = document.getElementById("sort");
const resetButton = document.getElementById("reset-filters");
const randomButton = document.getElementById("random-pick");
const resultCount = document.getElementById("result-count");
const noResults = document.getElementById("no-results");
const searchedName = document.getElementById("searched-name");
const suggestLink = document.getElementById("suggest-link");
const filteredOut = document.getElementById("filtered-out");
const filteredMessage = document.getElementById("filtered-message");
const clearFiltersButton = document.getElementById("clear-filters");

// so the random button doesn't pick the same place twice in a row
let lastPick = null;

// remember the original order so "Default order" can put them back
reviews.forEach(function (review, index) {
  review.dataset.order = index;
});

// lowercase, take out apostrophes and extra spaces so "stoners" still finds "Stoner's"
function cleanText(text) {
  return text.toLowerCase().replace(/['’]/g, "").trim();
}

// shows or hides each review based on the search box and dropdowns.
// Returns how many are showing, plus the names of reviews that match the search
// (ignoring the dropdowns) so we can tell "not reviewed" apart from "hidden by a filter".
function filterReviews() {
  const searchText = cleanText(searchBox.value);
  let shownCount = 0;
  const searchMatches = [];

  reviews.forEach(function (review) {
    const words = cleanText(review.dataset.name + " " + review.dataset.cuisine);
    const matchesSearch = words.includes(searchText);
    const matchesType = typeFilter.value === "all" || review.dataset.type === typeFilter.value;
    const matchesCuisine = cuisineFilter.value === "all" || review.dataset.cuisine === cuisineFilter.value;

    if (matchesSearch) {
      searchMatches.push(review.dataset.name);
    }

    if (matchesSearch && matchesType && matchesCuisine) {
      review.hidden = false;
      shownCount++;
    } else {
      review.hidden = true;
    }
  });

  return { shownCount: shownCount, searchMatches: searchMatches };
}

// lists the dropdowns that aren't set to "All", like "Type: Cafes & Desserts"
function describeFilters() {
  const active = [];

  if (typeFilter.value !== "all") {
    active.push("Type: " + typeFilter.options[typeFilter.selectedIndex].text);
  }
  if (cuisineFilter.value !== "all") {
    active.push("Cuisine: " + cuisineFilter.options[cuisineFilter.selectedIndex].text);
  }

  return active.join(", ");
}

// puts the reviews in order inside their own section (Restaurants or Cafes)
function sortReviews() {
  const sortBy = sortSelect.value;

  reviewSections.forEach(function (section) {
    const sectionReviews = Array.from(section.querySelectorAll(".review"));

    sectionReviews.sort(function (a, b) {
      let difference = 0;

      if (sortBy === "price-low") {
        difference = a.dataset.price - b.dataset.price;
      } else if (sortBy === "price-high") {
        difference = b.dataset.price - a.dataset.price;
      } else if (sortBy === "score") {
        difference = b.dataset.score - a.dataset.score;
      }

      // ties (and "Default order") fall back to the original order
      return difference || a.dataset.order - b.dataset.order;
    });

    // appendChild moves each review to the end of its section, so they end up in sorted order
    sectionReviews.forEach(function (review) {
      section.appendChild(review);
    });
  });
}

// runs every time the search box or a dropdown changes
function updateReviews() {
  const results = filterReviews();
  const shownCount = results.shownCount;
  sortReviews();

  // hide the Restaurants or Cafes heading if nothing in it is showing
  reviewSections.forEach(function (section) {
    const showing = section.querySelectorAll(".review:not([hidden])");
    section.hidden = showing.length === 0;
  });

  resultCount.textContent = "Showing " + shownCount + " of " + reviews.length + " reviews";

  // start with both messages hidden, then show the right one if nothing is showing
  noResults.hidden = true;
  filteredOut.hidden = true;

  if (shownCount === 0) {
    const typed = searchBox.value.trim();
    const matches = results.searchMatches;

    if (typed !== "" && matches.length === 0) {
      // the search doesn't match anything we've reviewed, even with the filters off, so point them to the suggest form
      searchedName.textContent = '"' + typed + '"';
      suggestLink.href = "suggest.html?restaurant=" + encodeURIComponent(typed);
      noResults.hidden = false;
    } else {
      // we do have reviews that match the search, but the Type or Cuisine dropdown is hiding them
      let message = "No reviews match ";

      if (typed !== "") {
        message += '"' + typed + '" with ';
      }
      message += "your current filters (" + describeFilters() + ").";

      if (typed !== "") {
        // "Halls Chophouse" or "Halls Chophouse and Hanabi Hibachi" or "A, B and C"
        let names = matches[matches.length - 1];
        if (matches.length > 1) {
          names = matches.slice(0, -1).join(", ") + " and " + names;
        }
        message += " Your search matches " + names + ", but ";
        if (matches.length === 1) {
          message += "it's hidden by these filters.";
        } else {
          message += "they're hidden by these filters.";
        }
      }

      filteredMessage.textContent = message;
      filteredOut.hidden = false;
    }
  }
}

// sets Type and Cuisine back to "All" but keeps what they typed in the search box
function clearFilters() {
  typeFilter.value = "all";
  cuisineFilter.value = "all";
  updateReviews();
  searchBox.focus();
}

// quick outline flash so the review someone jumped to is easy to spot
function flashReview(review) {
  review.classList.remove("picked");
  void review.offsetWidth; // restarts the animation if it's already running
  review.classList.add("picked");
  setTimeout(function () {
    review.classList.remove("picked");
  }, 1500);
}

// makes sure a review (or the Restaurants/Cafes section) that a link points to isn't hidden by the search or filters.
// Returns true if it had to clear the filters to show it.
function revealReview(id) {
  const target = document.getElementById(id);

  // only care about reviews and the two review sections, not "Back to top" and other links
  if (!target || !target.matches(".review, #restaurants, #cafes")) {
    return false;
  }

  let cleared = false;

  // closest("[hidden]") finds the target itself or a section around it that's hidden
  if (target.closest("[hidden]")) {
    searchBox.value = "";
    typeFilter.value = "all";
    cuisineFilter.value = "all";
    updateReviews();
    cleared = true;

    // the review's name, or the section heading like "Restaurants"
    let what;
    if (target.matches(".review")) {
      what = target.dataset.name;
    } else {
      what = "the " + target.querySelector("h2").textContent + " section";
    }
    resultCount.textContent = "Cleared your search and filters so you can see " + what + ". Showing " + reviews.length + " of " + reviews.length + " reviews.";
  }

  if (target.matches(".review")) {
    flashReview(target);
  }

  return cleared;
}

// puts the search and dropdowns back to how the page started
function resetFilters() {
  searchBox.value = "";
  typeFilter.value = "all";
  cuisineFilter.value = "all";
  sortSelect.value = "default";
  updateReviews();
  searchBox.focus();
}

// picks a random review from the ones showing and scrolls to it
function pickRandomReview() {
  const showing = Array.from(reviews).filter(function (review) {
    return !review.hidden;
  });

  if (showing.length === 0) {
    resultCount.textContent = "There's nothing to pick from. Try changing your search or filters.";
    return;
  }

  let pick = showing[Math.floor(Math.random() * showing.length)];

  // pick again if it landed on the same place as last time (only when there's another option)
  while (showing.length > 1 && pick === lastPick) {
    pick = showing[Math.floor(Math.random() * showing.length)];
  }
  lastPick = pick;

  pick.scrollIntoView({ behavior: "smooth", block: "start" });
  pick.querySelector("h3 a").focus({ preventScroll: true });
  resultCount.textContent = "Our pick: " + pick.dataset.name + "!";

  // flash the card so it's easy to spot
  flashReview(pick);
}

// show more / show less button on each review
document.querySelectorAll(".toggle-details").forEach(function (button) {
  button.addEventListener("click", function () {
    const details = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";

    details.hidden = isOpen;
    button.setAttribute("aria-expanded", !isOpen);

    if (isOpen) {
      button.textContent = "Show more";
    } else {
      button.textContent = "Show less";
    }
  });
});

// hook up the search, dropdowns and buttons
searchBox.addEventListener("input", updateReviews);
typeFilter.addEventListener("change", updateReviews);
cuisineFilter.addEventListener("change", updateReviews);
sortSelect.addEventListener("change", updateReviews);
resetButton.addEventListener("click", resetFilters);
randomButton.addEventListener("click", pickRandomReview);
clearFiltersButton.addEventListener("click", clearFilters);

// links on this page that jump to a review (At a Glance table, "Jump to Restaurants", etc.).
// The click runs before the browser jumps, so un-hiding the review here lets the jump land on it.
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function () {
    revealReview(link.getAttribute("href").slice(1));
  });
});

// for the back/forward buttons, a typed URL, or a link from another page like reviews.html#moa:
// if the review in the address is hidden, show it and scroll to it
function revealFromAddress() {
  const id = location.hash.slice(1);
  const target = document.getElementById(id);

  if (target && target.closest("[hidden]") && revealReview(id)) {
    target.scrollIntoView({ block: "start" });
  }
}

window.addEventListener("hashchange", revealFromAddress);

// run once when the page loads so the count is right
updateReviews();
revealFromAddress();
