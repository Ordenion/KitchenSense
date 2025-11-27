const pages = {
    welcome: `
        <div class="text-center">
            <h1 class="text-3xl font-bold mb-4">Welcome to KitchenSense</h1>
            <p class="text-lg mb-8">Your go-to app for kitchen management.</p>
            <button id="getStarted" class="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 font-semibold">Get Started</button>
        </div>
    `,
    home: `
        <div class="space-y-4">
            <h1 class="text-3xl font-bold mb-6 text-center">Home</h1>
            <button class="navBtn w-full bg-blue-500 text-white py-3 rounded hover:bg-blue-600 font-semibold">Add Products</button>
            <button class="navBtn w-full bg-green-500 text-white py-3 rounded hover:bg-green-600 font-semibold">Inventory</button>
            <button class="navBtn w-full bg-purple-500 text-white py-3 rounded hover:bg-purple-600 font-semibold">Recipes</button>
            <button class="navBtn w-full bg-pink-500 text-white py-3 rounded hover:bg-pink-600 font-semibold">Chat</button>
        </div>
    `
};

function loadPage(pageName) {
    const app = document.getElementById('app');
    app.innerHTML = pages[pageName] || pages.welcome;
    attachEventListeners();
}

function attachEventListeners() {
    const getStarted = document.getElementById('getStarted');
    if (getStarted) {
        getStarted.addEventListener('click', () => loadPage('home'));
    }
}

loadPage('welcome');