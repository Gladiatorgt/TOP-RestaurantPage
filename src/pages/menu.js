import { crel, apnd } from "../utils/dom";

export function renderMenu() {
  const content = document.getElementById("content");
  content.innerHTML = "";

  // Menu Main Section
  const menuSection = crel("section", "menu-section");

  // Menu Header
  const menuHeader = crel("div", "menu-header");
  const subTitle = crel("p", "menu-subtitle", "Curated Selection");
  const mainTitle = crel("h1", "menu-title", "Our Culinary Collection");
  const desc = crel(
    "p",
    "menu-desc",
    "Crafted with heirloom recipes, seasonal organic produce, and time-honored artisanal Indian spices.",
  );
  apnd(menuHeader, subTitle, mainTitle, desc);

  // Menu Categories
  const categories = [
    {
      title: "Signature Starters",
      items: [
        {
          name: "Heritage Saffron Paneer Tikka",
          price: "₹450",
          tag: "Chef's Special",
          desc: "Charcoal-roasted cottage cheese infused with Kashmiri saffron, mint chutney, and edible gold leaf.",
        },
        {
          name: "Crispy Truffle Kachori",
          price: "₹380",
          tag: "Vegetarian",
          desc: "Artisanal flaky pastry stuffed with wild mushrooms, black truffle oil, and spiced lentil mousse.",
        },
        {
          name: "Smoked Spiced Lamb Chops",
          price: "₹650",
          tag: "Signature",
          desc: "Slow-cooked organic lamb chops glazed with jaggery tamarind reduction and charred star anise.",
        },
      ],
    },
    {
      title: "Grand Main Courses",
      items: [
        {
          name: "Shahi Royal Dal Aangan",
          price: "₹520",
          tag: "Heirloom 36-hr Cook",
          desc: "Simmered overnight over charcoal embers, finished with farm butter, cream, and roasted cumin.",
        },
        {
          name: "Kashmiri Guchhi Morel Curry",
          price: "₹890",
          tag: "Rare Harvest",
          desc: "Wild Himalayan Guchhi mushrooms cooked in rich cashew, cardamom, and birchwood smoke gravy.",
        },
        {
          name: "Dum Pukht Awadhi Biryani",
          price: "₹680",
          tag: "House Classic",
          desc: "Long-grain aged Basmati rice layered with spiced tender lamb, saffron milk, sealed in clay pot.",
        },
        {
          name: "Pan-Seared Sea Bass Malabar",
          price: "₹750",
          tag: "Fresh Catch",
          desc: "Wild-caught sea bass in coconut milk, raw mango broth, fresh curry leaves, and mustard seed tempura.",
        },
      ],
    },
    {
      title: "Artisanal Desserts & Beverages",
      items: [
        {
          name: "Rose & Pistachio Kulfi Sphere",
          price: "₹320",
          tag: "Dessert",
          desc: "Hand-churned milk gelato encasing roasted pistachio brittle and organic Damask rose reduction.",
        },
        {
          name: "Gold Leaf Shahi Tukda",
          price: "₹360",
          tag: "Dessert",
          desc: "Brioche soaked in cardamom rabri, topped with slivered almonds, silver vark, and saffron syrup.",
        },
        {
          name: "Royal Saffron Thandai Cocktail",
          price: "₹420",
          tag: "Craft Beverage",
          desc: "Aged spirits, artisanal thandai spice blend, rose petals, and raw jaggery syrup over crystal ice.",
        },
      ],
    },
  ];

  // Build Category Sections
  const menuContainer = crel("div", "menu-container");

  categories.forEach((cat) => {
    const catBlock = crel("div", "menu-category");
    const catTitle = crel("h2", "category-title", cat.title);
    const itemsGrid = crel("div", "menu-grid");

    cat.items.forEach((item) => {
      const card = crel("div", "menu-card");

      const topRow = crel("div", "menu-card-top");
      const itemName = crel("h3", "item-name", item.name);
      const itemPrice = crel("span", "item-price", item.price);
      apnd(topRow, itemName, itemPrice);

      const tagSpan = crel("span", "item-tag", item.tag);
      const itemDesc = crel("p", "item-desc", item.desc);

      apnd(card, topRow, tagSpan, itemDesc);
      apnd(itemsGrid, card);
    });

    apnd(catBlock, catTitle, itemsGrid);
    apnd(menuContainer, catBlock);
  });

  apnd(menuSection, menuHeader, menuContainer);
  apnd(content, menuSection);
}
