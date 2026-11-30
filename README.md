# SpurEatic

Honest reviews of local food spots in Columbia, SC.

- **Live site:** https://YOUR-USERNAME.github.io/spureatic/
- **Built by:** Jacob Hilliard (solo project)
- **Class:** ITEC 362, Introduction to Web Systems, University of South Carolina, Fall 2026
- No install needed. Use the live link or open `index.html` in a browser.

## Purpose

- I wanted a full local food website that me and my friends can use to remember how we actually felt about a place, not just "yeah it was good."
- It also shows other people how we thought about each spot and why, so they can decide if it's worth going.
- Every place gets scored out of 10 in the same five categories: atmosphere, presentation, service, food, and price valuation. The overall score is the average of those five, so we can compare places fairly.

## Who It's For

- Me and my friends, so we have one place to look back at our ratings
- College students and anyone else in Columbia looking for an honest take on local restaurants, cafes, and dessert spots

## Pages

- **Home:** what the site is, how we rate, the price guide, and the latest reviews
- **Reviews:** all 7 reviews split into Restaurants and Cafes & Desserts, plus an At a Glance ranking table, search, filters, sorting, and a "Pick for me" button
- **About:** the three of us and what each of us cares about most in a restaurant
- **Suggest a Place:** a form where people can send us a spot to try

## Corrections Made

**Milestone 6 feedback**

- **Duplicate detection:** "Samoan Kitchen" used to say we already reviewed Moa because "samoan" has "moa" inside it. Now the form compares whole words and skips common words like "pizza" or "cafe," so a different restaurant doesn't get flagged as one we already did.
- **No-results message:** searching "Halls" with the Cafes filter used to say we hadn't reviewed Halls. Now it says no reviews match the current filters, names the review that's being hidden, and gives a Clear filters button. The "Suggest it" message only shows when nothing we reviewed matches at all.
- **At a Glance links:** clicking a review in the table while a filter was hiding it didn't go anywhere. Now it clears the search and filters, jumps to the review, and flashes it so it's easy to spot.

**Other finishing touches**

- Swapped the placeholder Nibl name card for a real photo and added photos to Hanabi, Moa, Que Bueno, and Kaminsky's, so every review has one now
- Removed an unused placeholder image and added a small icon for the browser tab
- Moved the photo credits off the page footers and into this README

## Scope and Design Changes

- Started as one basic HTML page with only Halls Chophouse and grew into four pages and seven reviews
- Added a separate Cafes & Desserts section once we started reviewing dessert spots
- Switched from a total out of 50 to an average out of 10 so the scores are easier to read
- Added a price tier ($, $$, $$$) to every review
- Added the Suggest a Place page
- Milestone 6 added the JavaScript: search, type and cuisine filters, sorting, show more/less, the random pick button, form checking, and dark mode

## Testing

- Tested every page in Chrome on a desktop screen and a phone-sized screen, in both light and dark mode
- Checked that every link, image, and nav item works and that nothing scrolls sideways on a phone
- Used only the keyboard (Tab and Enter) to get through the filters, buttons, links, and form
- Tried the form with empty fields, a bad email, places we already reviewed (like "Moa Korean" and "Halls"), and a new place ("Samoan Kitchen")
- Tried search and filter combos that return nothing, like "Halls" with Cafes selected, plus searches for places we haven't reviewed
- Clicked At a Glance links while filters were on, and used the back button, to make sure the review always shows up
- Checked the browser console for JavaScript errors (none)
- Checked everything again on the live GitHub Pages site after publishing

## Limitations and Simulations

- The Suggest a Place form is simulated. Nothing gets sent anywhere, and the site tells you that after you submit.
- There's no database, so the reviews are typed right into the HTML. Adding a new place means updating the Reviews page, the At a Glance table, the home page list, and the list in `suggest.js`.
- The duplicate check only knows our seven places and goes by whole words, so a misspelled name (like "Kaminski") won't get caught.
- Dark mode is saved in your browser, so it won't carry over to a different device.
- The scores are just our opinions from our own visits. They're honest, but they're not professional reviews.
- Only seven places so far, all in Columbia.

## Contributions

- **Jacob Hilliard (only member):** planned the site, made the Figma prototype, wrote the content, built all the HTML, CSS, and JavaScript, tested it, and published it on GitHub Pages
- Hayden Morgan and Lucas show up on the About page as fellow reviewers, but building the website was just me

## Photo Credits

- [Columbia skyline](https://commons.wikimedia.org/wiki/File:Fall_skyline_of_Columbia_SC_from_Arsenal_Hill.jpg) (Home page), [steak](https://commons.wikimedia.org/wiki/File:Delmonico_Steak.jpg) (Halls Chophouse), and [pizza](https://commons.wikimedia.org/wiki/File:Supreme_pizza.jpg) (Stoner's Pizza Joint) are from Wikimedia Commons
