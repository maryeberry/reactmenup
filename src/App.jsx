import "./App.css"
import MenuApp from "./components/MenuApp"

const data = [
  {
    menuName: "Dinner",
    menuItems: [
      {
        itemId: 1,
        itemPrice: "10",
        itemName: "Lasagne",
        itemDescription:
          "Meat and cheese layered between house-made pasta with bell peppers and onions.",
      },
      {
        itemId: 2,
        itemPrice: "12",
        itemName: "Grilled Salmon",
        itemDescription:
          "Fresh Atlantic salmon grilled with lemon butter and herbs.",
      },
      {
        itemId: 3,
        itemPrice: "11",
        itemName: "Cheese Ravioli",
        itemDescription:
          "House-made ravioli stuffed with ricotta and parmesan cheese in marinara sauce.",
      },
      {
        itemId: 4,
        itemPrice: "14",
        itemName: "Chicken Parmesan",
        itemDescription:
          "Breaded chicken breast topped with marinara sauce and melted mozzarella.",
      },
    ],
  },
  {
    menuName: "Dessert",
    menuItems: [
      {
        itemId: 5,
        itemPrice: "7",
        itemName: "Tiramisu",
        itemDescription:
          "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream.",
      },
      {
        itemId: 6,
        itemPrice: "6",
        itemName: "Chocolate Cake",
        itemDescription: "Rich dark chocolate cake with ganache frosting.",
      },
      {
        itemId: 7,
        itemPrice: "5",
        itemName: "Cannolis",
        itemDescription:
          "Crispy pastry shells filled with sweet ricotta cream and chocolate chips.",
      },
      {
        itemId: 8,
        itemPrice: "4",
        itemName: "Cappuccino",
        itemDescription:
          "Rich espresso topped with steamed milk foam.",
      },
    ],
  },
]

const App = () => {
  return (
    <div className="App">
      <MenuApp data={data}></MenuApp>
    </div>
  )
}

export default App
