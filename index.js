async function getData() {
  let res = await fetch("https://dummyjson.com/products");
  try {
    if (!res.ok) {
      throw "something went  wrong";
    }
    let data = await res.json();
    fetchData(data.products);
  } catch (error) {
    console.log(error);
  }
}

function fetchData(products) {
  let parent = document.getElementById("main");

  products.forEach((element) => {
    let child = document.createElement("div");
    child.innerHTML = `
  <h2>ID : ${element.id}</h2>
  <h3>${element.title}</h3>
  <h3>Brand:${element.brand}</h3>
  <img src="${element.thumbnail}" alt="">
  <h3>Category:${element.category}</h3>
  <h3>Rating:${element.rating}</h3>
  <p>Price : $ ${element.price}</p>
  <p>Description: ${element.description}</p>

  `;
    parent.appendChild(child);
  });
}

getData();
