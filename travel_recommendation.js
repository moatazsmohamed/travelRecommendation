/* TravelBloom - Travel Recommendation Web Application
 * Final project for "JavaScript Programming Essentials" (IBM Full-Stack JavaScript Developer).
 *
 * Features:
 *  - Single-page navigation between Home, About Us and Contact Us.
 *  - Search bar (Home only) that fetches travel_recommendation_api.json and filters
 *    recommendations by beach / temple / country keywords (any case, singular or plural).
 *  - Clear button that resets the search input and the displayed results.
 *  - Contact form with client-side validation and a confirmation message.
 */

/* ----------------------------- Element references ----------------------------- */
const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const resultsGrid = document.getElementById("resultsGrid");
const resultsTitle = document.getElementById("resultsTitle");
const resultsMessage = document.getElementById("resultsMessage");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const pages = Array.from(document.querySelectorAll(".page"));

/* Cached copy of the JSON data so it is fetched only once. */
let travelData = null;

/* -------------------------------- Navigation -------------------------------- */
function showPage(pageId, updateHash = true) {
  pages.forEach((page) => {
    page.hidden = page.id !== pageId;
  });

  navLinks.forEach((link) => {
    const isActive = link.dataset.page === pageId;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  /* The lab instructions require the search bar and its buttons on the Home page only. */
  searchBar.hidden = pageId !== "home";

  if (updateHash) {
    history.replaceState(null, "", "#" + pageId);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(link.dataset.page);
  });
});

window.addEventListener("hashchange", () => {
  const pageId = window.location.hash.replace("#", "");
  if (["home", "about", "contact"].includes(pageId)) {
    showPage(pageId, false);
  }
});

/* Restore the page requested in the URL hash (defaults to Home). */
const initialPage = window.location.hash.replace("#", "");
showPage(["home", "about", "contact"].includes(initialPage) ? initialPage : "home", false);

/* ----------------------------------- Data ----------------------------------- */
async function loadTravelData() {
  if (travelData) {
    return travelData;
  }
  const response = await fetch("travel_recommendation_api.json");
  if (!response.ok) {
    throw new Error("Unable to load travel data (" + response.status + ").");
  }
  travelData = await response.json();
  return travelData;
}

/* Maps any variation of the keywords to a data category. */
function detectCategory(term) {
  const value = term.trim().toLowerCase();
  if (!value) {
    return null;
  }
  if (value.includes("beach")) {
    return "beaches";
  }
  if (value.includes("temple")) {
    return "temples";
  }
  if (value.includes("countr")) {
    return "countries";
  }
  return null;
}

/* --------------------------------- Rendering --------------------------------- */
function formatLocalTime(timeZone) {
  if (!timeZone) {
    return "";
  }
  try {
    return new Date().toLocaleTimeString("en-US", {
      timeZone,
      hour12: true,
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
  } catch (error) {
    return "";
  }
}

function createCard({ tag, name, imageUrl, description, cityList, timeZone }) {
  const card = document.createElement("article");
  card.className = "result-card";

  const image = document.createElement("img");
  image.src = imageUrl;
  image.alt = name;
  image.loading = "lazy";
  card.appendChild(image);

  const body = document.createElement("div");
  body.className = "result-body";

  const tagElement = document.createElement("span");
  tagElement.className = "result-tag";
  tagElement.textContent = tag;
  body.appendChild(tagElement);

  const title = document.createElement("h3");
  title.textContent = name;
  body.appendChild(title);

  const text = document.createElement("p");
  text.textContent = description;
  body.appendChild(text);

  if (cityList && cityList.length) {
    const list = document.createElement("ul");
    list.className = "city-list";
    cityList.forEach((city) => {
      const item = document.createElement("li");
      item.textContent = city;
      list.appendChild(item);
    });
    body.appendChild(list);
  }

  const localTime = formatLocalTime(timeZone);
  if (localTime) {
    const timeElement = document.createElement("p");
    timeElement.className = "result-time";
    timeElement.textContent = "\uD83D\uDD52 Local time: " + localTime;
    body.appendChild(timeElement);
  }

  card.appendChild(body);
  return card;
}

function renderResults(cards, heading) {
  resultsGrid.innerHTML = "";
  resultsMessage.classList.add("hidden");

  if (!cards.length) {
    resultsTitle.classList.add("hidden");
    resultsMessage.textContent =
      'No recommendations found. Try searching for "beach", "temple" or "country".';
    resultsMessage.classList.remove("hidden");
    return;
  }

  resultsTitle.textContent = heading;
  resultsTitle.classList.remove("hidden");
  cards.forEach((card) => resultsGrid.appendChild(card));
}

/* ---------------------------------- Search ---------------------------------- */
async function handleSearch() {
  const category = detectCategory(searchInput.value);

  if (!category) {
    renderResults([], "");
    return;
  }

  try {
    const data = await loadTravelData();
    const cards = [];
    let heading = "";

    if (category === "beaches") {
      heading = "Beach Recommendations";
      data.beaches.forEach((item) => {
        cards.push(createCard({ tag: "Beach", ...item }));
      });
    } else if (category === "temples") {
      heading = "Temple Recommendations";
      data.temples.forEach((item) => {
        cards.push(createCard({ tag: "Temple", ...item }));
      });
    } else {
      heading = "Country Recommendations";
      data.countries.forEach((country) => {
        cards.push(
          createCard({
            tag: "Country",
            name: country.name,
            imageUrl: country.cities[0].imageUrl,
            description: country.cities
              .map((city) => city.name + " \u2013 " + city.description)
              .join(" "),
            cityList: country.cities.map((city) => city.name),
            timeZone: country.timeZone,
          })
        );
      });
    }

    renderResults(cards, heading);
  } catch (error) {
    resultsTitle.classList.add("hidden");
    resultsMessage.textContent = error.message;
    resultsMessage.classList.remove("hidden");
  }
}

function clearResults() {
  searchInput.value = "";
  resultsGrid.innerHTML = "";
  resultsTitle.classList.add("hidden");
  resultsMessage.classList.add("hidden");
  searchInput.focus();
}

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    handleSearch();
  }
});
clearBtn.addEventListener("click", clearResults);

/* ---------------------------------- Contact --------------------------------- */
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formStatus.style.color = "#b91c1c";
    formStatus.textContent = "Please fill in your name, email and message before submitting.";
    return;
  }

  formStatus.style.color = "";
  formStatus.textContent =
    "Thank you, " + name + "! Your message has been received. We will reply to " + email + " shortly.";
  contactForm.reset();
});
