console.log("StormLabs Started 🚀");

import { loadFeaturedProducts } from "./products.js";

/*=========================================================
 Component Loader
=========================================================*/

async function loadComponent(id, url) {
    const container = document.getElementById(id);

    if (!container) return;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to load ${url}`);
    }

    container.innerHTML = await response.text();
}

/*=========================================================
 Application Initialization
=========================================================*/

document.addEventListener("DOMContentLoaded", async () => {

    try {

        await Promise.all([

            loadComponent("navbar", "components/navbar.html"),

            loadComponent("hero", "components/hero.html"),

            loadComponent("engineering-solutions", "components/engineering-solutions.html"),

            loadComponent("why-stormlabs", "components/why-stormlabs.html"),

            loadComponent("footer", "components/footer.html"),
            

        ]);

        loadFeaturedProducts();

        console.log("StormLabs Loaded Successfully ✅");

    } catch (error) {

        console.error(error);

    }

});