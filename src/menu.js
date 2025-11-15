import "./styles.css";
import Bitter from "./bitter.jpg";
import IndiaAle from "./india_ale.jpg";
import Brown from "./brown.jpg";
import Garlic from "./garlic.jpg";
import Burger from "./burger.jpg";
import Fish from "./fish.jpg";
import Treacle from "./treacle.jpg";
import IceCream from "./ice-cream.jpg";

function createBeverageMenu() {
  const beverageMenu = [
    {
      menuName: "Bitter - £5",
      menuDecription:
        "Bitter is an English style of pale ale that varies in colour from gold to dark amber, and in strength typically 3% to 5.5% alcohol by volume.",
      menuImage: Bitter,
    },
    {
      menuName: "India Pale Ale - £3",
      menuDecription:
        "India Pale Ale is a hopper beer style within the broader category of pale ale. IPA originated in the United Kingdom, to be exported to East India Company until 1858.",
      menuImage: IndiaAle,
    },
    {
      menuName: "Brown Ale - £3.5",
      menuDecription:
        "Brown Ale is a style of beer with a dark amber or brown colour. The term was first used by London brewers in the late 17th century to describe a lightly hopped ale brewed from 100% brown malt. Brown Ale is a type of Ale.",
      menuImage: Brown,
    },
  ];
  const beverageList = beverageMenu.map((item) => {
    const beverageCard = document.createElement("div");
    beverageCard.classList.add("card-text");
    const beverageName = document.createElement("h2");
    beverageName.textContent = item.menuName;
    beverageCard.appendChild(beverageName);

    const beverageDescription = document.createElement("p");
    beverageDescription.textContent = item.menuDecription;
    beverageCard.appendChild(beverageDescription);

    const beverageImage = document.createElement("div");
    beverageImage.classList.add("menu-image");
    beverageImage.style.backgroundImage = `url(${item.menuImage})`;
    beverageCard.appendChild(beverageImage);

    return beverageCard;
  });

  return beverageList;
}

function createFoodMenu() {
  const foodMenu = [
    {
      menuName: "Garlic Bread - £3",
      menuDecription:
        "Garlic Bread consists of bread topped with garlic and olive oil, and include additional herbs, such as oregano, chives or parsley.It is then grilled until toasted.",
      menuImage: Garlic,
    },
    {
      menuName: "Chicken Burger - £9.30",
      menuDecription:
        "Two chicken breast topped with melted mature cheddar and bacon.",
      menuImage: Burger,
    },
    {
      menuName: "Fish & Chips - £8.5",
      menuDecription:
        "Hand-battered fish served with chips mushy or garden peas, tartare sauce and lemon.",
      menuImage: Fish,
    },
  ];
  const foodList = foodMenu.map((item) => {
    const foodCard = document.createElement("div");
    foodCard.classList.add("card-text");
    const foodName = document.createElement("h2");
    foodName.textContent = item.menuName;
    foodCard.appendChild(foodName);

    const foodDescription = document.createElement("p");
    foodDescription.textContent = item.menuDecription;
    foodCard.appendChild(foodDescription);

    const foodImage = document.createElement("div");
    foodImage.classList.add("menu-image");
    foodImage.style.backgroundImage = `url(${item.menuImage})`;
    foodCard.appendChild(foodImage);

    return foodCard;
  });

  return foodList;
}

function createDessertsMenu() {
  const desssetMenu = [
    {
      menuName: "Treacle Sponge - £3.5",
      menuDecription: "Indulgent treacle suet sponge.",
      menuImage: Treacle,
    },
    {
      menuName: "Ice Cream - £3.2",
      menuDecription:
        "3 scoops of your choice of chocolate strawberry, or vanilla flavours.",
      menuImage: IceCream,
    },
  ];
  const dessertList = desssetMenu.map((item) => {
    const dessertCard = document.createElement("div");
    dessertCard.classList.add("card-text");
    const dessertName = document.createElement("h2");
    dessertName.textContent = item.menuName;
    dessertCard.appendChild(dessertName);

    const dessertDescription = document.createElement("p");
    dessertDescription.textContent = item.menuDecription;
    dessertCard.appendChild(dessertDescription);

    const dessertImage = document.createElement("div");
    dessertImage.classList.add("menu-image");
    dessertImage.style.backgroundImage = `url(${item.menuImage})`;
    dessertCard.appendChild(dessertImage);

    return dessertCard;
  });

  return dessertList;
}

function createMenuCard() {
  const card = document.createElement("div");
  card.classList.add("card");

  const menuHeader = document.createElement("h1");
  menuHeader.textContent = "Menu";
  card.appendChild(menuHeader);

  const beverage = document.createElement("h2");
  beverage.textContent = "Beverage";
  card.appendChild(beverage);

  createBeverageMenu().map((item) => {
    card.appendChild(item);
  });

  const food = document.createElement("h2");
  food.textContent = "Food";
  card.appendChild(food);

  createFoodMenu().map((item) => {
    card.appendChild(item);
  });

  const dessert = document.createElement("h2");
  dessert.textContent = "Dessert";
  card.appendChild(dessert);

  createDessertsMenu().map((item) => {
    card.appendChild(item);
  });

  return card;
}

export { createMenuCard };
