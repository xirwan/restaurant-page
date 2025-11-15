import "./styles.css";

function createBarDescription() {
  const barDescription = document.createElement("div");
  barDescription.classList.add("card-text");
  const descriptionText = document.createElement("p");
  descriptionText.textContent =
    "Red star bar provides the best beer, quality and hygienic food, with a jazz band playing every night with different songs.";
  barDescription.appendChild(descriptionText);
  const ownerName = document.createElement("h2");
  ownerName.textContent = "Irwan";
  barDescription.appendChild(ownerName);

  return barDescription;
}

function createBarOpenHour() {
  const barOpenHour = document.createElement("div");
  barOpenHour.classList.add("card-text");
  const hours = document.createElement("h2");
  hours.textContent = "Hours";
  barOpenHour.appendChild(hours);

  const dayList = document.createElement("ul");
  const days = [
    "Sunday 6 PM - 3 AM",
    "Monday 6 PM - 3 AM",
    "Tuesday 6 PM - 3 AM",
    "Wednesday 6 PM - 3 AM",
    "Thursday 6 PM - 3 AM",
    "Friday 6 PM - 3 AM",
    "Saturday 6 PM - 3 AM",
  ];
  days.forEach((day) => {
    const dayElement = document.createElement("li");
    dayElement.textContent = day;
    dayList.appendChild(dayElement);
  });
  barOpenHour.appendChild(dayList);

  barOpenHour.style.textAlign = "center";

  return barOpenHour;
}

function createBarLocation() {
  const barLocation = document.createElement("div");
  barLocation.classList.add("card-text");
  const locationHeader = document.createElement("h2");
  locationHeader.textContent = "Location";
  barLocation.appendChild(locationHeader);

  const location = document.createElement("p");
  location.textContent = "29 St Martin's Ln, London WC2N 4ER, Great Britain";
  barLocation.appendChild(location);

  const phoneNumber = document.createElement("p");
  phoneNumber.textContent = "085734562339";
  barLocation.appendChild(phoneNumber);

  return barLocation;
}

function createHomeCard() {
  const card = document.createElement("div");
  card.classList.add("card");

  const barName = document.createElement("h1");
  barName.textContent = "Red Star Bar";
  card.appendChild(barName);

  card.appendChild(createBarDescription());
  card.appendChild(createBarOpenHour());
  card.appendChild(createBarLocation());

  return card;
}

export { createHomeCard };
