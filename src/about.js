import "./styles.css";

function createContactUs() {
  const contacts = [
    {
      contactName: "Chef - Irwan",
      contactNumber: "irwan@example.com (888-888-8888)",
    },
    {
      contactName: "Manager - Aldo",
      contactNumber: "aldo@example.com (888-888-8888)",
    },
    {
      contactName: "Waiter - James",
      contactNumber: "james@example.com (888-888-8888)",
    },
  ];
  const contactList = contacts.map((item) => {
    const contactCard = document.createElement("div");
    contactCard.classList.add("card-text");
    const contactName = document.createElement("h2");
    contactName.textContent = item.contactName;
    contactCard.appendChild(contactName);

    const contactNumber = document.createElement("h3");
    contactNumber.textContent = item.contactNumber;
    contactCard.appendChild(contactNumber);

    contactCard.style.textAlign = "center";

    return contactCard;
  });

  return contactList;
}

function createAboutCard() {
  const card = document.createElement("div");
  card.classList.add("card");
  const aboutheader = document.createElement("h1");
  aboutheader.textContent = "Contact Us";
  card.appendChild(aboutheader);

  createContactUs().map((item) => {
    card.appendChild(item);
  });

  return card;
}

export { createAboutCard };
