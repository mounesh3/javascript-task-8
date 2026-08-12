// Get Products from API

        fetch("https://fakestoreapi.com/products")

            .then(response => response.json())

            .then(products => {

                let ProductData = "";

                products.forEach(product => {

                    ProductData += `
                    
                        <div class="card">

                            <h3>${product.title}</h3>

                            <img src="${product.image}">

                            <p>Price: $${product.price}</p>

                            <p>Category: ${product.category}</p>

                            <p>Rating: ${product.rating.rate}</p>

                        </div>
                    
                    `;
                });

                document.getElementById("products").innerHTML = ProductData;

            });

            