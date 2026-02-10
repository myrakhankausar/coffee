// Menu Grid Logic
let basketCount = 0;
const basketBtn = document.querySelector('.basket-btn');

// 1. Category Chip Selection
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => {
    chip.addEventListener('click', () => {
        // Update UI for active chip
        document.querySelector('.chip.active').classList.remove('active');
        chip.classList.add('active');
        
        console.log(`Filtering by: ${chip.innerText}`);
        // In a real app, you would hide/show cards here based on data-attributes
    });
});

// 2. Add to Cart Functionality
const cartButtons = document.querySelectorAll('.cart-btn');
cartButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Get the specific drink name for the clicked button
        const card = btn.closest('.card');
        const drinkName = card.querySelector('h3').innerText;
        const price = card.querySelector('.price').innerText;

        // Update Basket
        basketCount++;
        basketBtn.innerText = `my basket (${basketCount})`;
        
        // Visual feedback on button
        btn.innerText = "Added!";
        btn.style.backgroundColor = "#5d2a18";
        
        setTimeout(() => {
            btn.innerText = "to cart";
            btn.style.backgroundColor = "#ffffff99";
        }, 1000);

        console.log(`Added ${drinkName} (${price}) to cart.`);
    });
});

// 3. "More" Button Simulation
const moreBtn = document.querySelector('.more-btn');
moreBtn.addEventListener('click', () => {
    moreBtn.innerText = "Loading...";
    setTimeout(() => {
        alert("Fetching more delicious drinks...");
        moreBtn.innerText = "More";
    }, 800);
});