const products = [
    {
        title: "iPhone 16",
        price: 79999,
        category: "Mobile",
        img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSgEtF4RjKQ1fzi7SfgGOdPGNmgyJZ-NOZLOLpewb5eLpSUhmKXdaoFniOhV2-VaEr63oKCnPrSv_mEnXrmXzf0P4VkQRElngs3Z8Z3Fc9k538fJQ5AlNbrNlG5pYgznwPuPsESBw&usqp=CAc"
    },
    
    {
        title: "Samsung Tablet S10",
        price: 54999,
        category: "Tablet",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh3vqxypHGkV0Mdrlll_MGSAy56-71Gt_UbKvQGAOsvQ&s"
    },
    {
        title: "Logitech Gaming Mouse",
        price: 1999,
        category: "Accessories",
        img: "https://images.unsplash.com/photo-1527814050087-3793815479db"
    },

    {
        title: "MacBook Air M3",
        price: 99999,
        category: "Laptop",
        img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
        title: "HP Pavilion Laptop",
        price: 64999,
        category: "Laptop",
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
        title: "Sony Bravia 55 inch TV",
        price: 54999,
        category: "TV",
        img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1"
    },
    {
        title: "Apple Watch Series 10",
        price: 46999,
        category: "Watch",
        img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12"
    },
    {
        title: "Samsung Galaxy Watch",
        price: 29999,
        category: "Watch",
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },
    {
        title: "Sony Wireless Headphones",
        price: 29999,
        category: "Headphones",
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },
    {
        title: "JBL Bluetooth Speaker",
        price: 4999,
        category: "Speaker",
        img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1"
    },
    {
        title: "Leather Office Bag",
        price: 3499,
        category: "Bag",
        img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
    },
    {
        title: "Gaming Keyboard",
        price: 2499,
        category: "Accessories",
        img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3"
    }
];
// localStorage.setItem("products", JSON.stringify(products));


function addProduct() {

    let products = JSON.parse(localStorage.getItem("products"));

    let title = prompt("Enter Product Name:");

    if (title == null || title.trim() == "") {
        return;
    }

    let price = prompt("Enter Product Price:");

    if (price == null || price.trim() == "") {
        return;
    }

    let category = prompt("Enter Product Category:");

    if (category == null || category.trim() == "") {
        return;
    }

    let img = prompt("Enter Product Image URL:");

    if (img == null || img.trim() == "") {
        return;
    }

    let newProduct = {
        title: title,
        price: Number(price),
        category: category,
        img: img
    };


    products.push(newProduct);

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );
    displayProducts(products);
}


if (localStorage.getItem("products") == null) {
    localStorage.setItem("products", JSON.stringify(products));
}


function displayProducts(products) {

    let wrapper = document.querySelector(".wrapper");
    wrapper.innerHTML = "";


    let main = document.createElement("main");


    products.forEach((item, index) => {

        let div = document.createElement("div");
        let img = document.createElement("img");
        let h3 = document.createElement("h3");
        let p = document.createElement("p");
        let category = document.createElement("p");
        let editBtn = document.createElement("button");
        let deleteBtn = document.createElement("button");

        img.src = item.img;
        h3.innerText = item.title;
        p.innerText = "₹" + item.price;
        category.className = "category";
        category.innerText = "Category: " + item.category;
        editBtn.innerText = "Edit";
        deleteBtn.innerText = "Delete";


        editBtn.onclick = function () {
            editProduct(index);
        };


        deleteBtn.onclick = function () {
            deleteProduct(index);
        };
        div.appendChild(img);
        div.appendChild(h3);
        div.appendChild(p);
        div.appendChild(category);
        div.appendChild(editBtn);
        div.appendChild(deleteBtn);

        main.appendChild(div);

    });
    wrapper.appendChild(main);
}


function getProducts(parameter) {

    let products = JSON.parse(localStorage.getItem("products"));

    if (parameter === "price low to high") {
        products.sort((a, b) => {
            return a.price - b.price;
        });
    }

    else if (parameter == "price high to low") {
        products.sort((a, b) => {
            return b.price - a.price;
        });

    }

    else {
        products = JSON.parse(localStorage.getItem("products"));
    }


    localStorage.setItem("products", JSON.stringify(products)
    );
    displayProducts(products);
}


function deleteProduct(index) {

    let products = JSON.parse(localStorage.getItem("products"));


    let confirmDelete =
        confirm("Are you sure you want to delete this product?");


    if (confirmDelete) {
        products.splice(index, 1);
        localStorage.setItem("products", JSON.stringify(products));
        displayProducts(products);
    }
}

function editProduct(index) {

    let products = JSON.parse(localStorage.getItem("products"));


    let newTitle =
        prompt("Enter Product Name:", products[index].title
        );


    if (newTitle == null) {
        return;
    }


    let newPrice = prompt("Enter Product Price:",
        products[index].price
    );

    if (newPrice == null) {
        return;
    }


    let newCategory =
        prompt("Enter Product Category:", products[index].category
        );


    if (newCategory == null) {
        return;
    }

    let newImg =
        prompt("Enter Product Image URL:", products[index].img
        );

    if (newImg == null) {
        return;
    }

    products[index].title = newTitle;

    products[index].price = Number(newPrice);

    products[index].category = newCategory;

    products[index].img = newImg;

    localStorage.setItem("products", JSON.stringify(products));
    displayProducts(products);
}

let storedProducts = JSON.parse(localStorage.getItem("products"));
displayProducts(storedProducts);