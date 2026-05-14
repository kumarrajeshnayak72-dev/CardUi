let products = [
  {
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    name: "Mountain View",
    description: "A beautiful mountain landscape with greenery."
  },
  {
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
    name: "Beach",
    description: "A calm beach with blue water and soft sand."
  },
  {
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    name: "Dog",
    description: "A cute dog sitting and looking at the camera."
  },
  {
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    name: "Forest",
    description: "A green forest with sunlight passing through trees."
  },
  {
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    name: "Laptop Setup",
    description: "A modern coding workspace with a laptop and desk."
  },
  {
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    name: "Office Team",
    description: "People working together in a modern office."
  }
];

let main = document.querySelector("#main");

products.forEach((product) => {
    main.innerHTML += `
        <div id="card">
            <div id="pic">
                <img src="${product.image}" alt="">
            </div>

            <h1>${product.name}</h1>
            <h3>${product.description}</h3>
        </div>
    `;
});
