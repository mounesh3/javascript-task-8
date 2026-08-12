// Select gallery

let gallery = document.querySelector(".gallery");

fetch("https://fakestoreapi.com/products")

.then(response => response.json())

.then(products =>  {

    products.forEach(product =>  {

        // Create image

        let image = document.createElement("img");

        // Set image source

        image.src = product.image;

        // Add image to gallery

        gallery.appendChild(image);
    });

});