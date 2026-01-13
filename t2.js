const hero = document.querySelector(".hero");

const images = [
    "https://www.sotrue.in/cdn/shop/products/11_2_-min.jpg?v=1699465157&width=4000.jpg",
    "https://www.sotrue.in/cdn/shop/products/11_2_-min.jpg?v=1699465157&width=4000.jpg",
    "https://www.sotrue.in/cdn/shop/products/11_2_-min.jpg?v=1699465157&width=4000.jpg"
];

let index = 0;

setInterval(() => {
    index = (index + 1) % images.length;
    hero.style.backgroundImage = `url(${images[index]})`;
}, 4000);
