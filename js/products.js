/*=========================================================
 PRODUCT DATABASE
 StormLabs Engineering Solutions
=========================================================*/

export const products = [

{
    title:"Water Tank Controller",

    category:"Smart Home",

    status:"Coming Soon",

    description:
    "Wireless intelligent water level monitoring and automatic motor control.",

    image:"assets/images/products/water-controller.svg"
},

{
    title:"Vehicle Security System",

    category:"Automotive",

    status:"Research",

    description:
    "Smart vehicle protection with embedded security and diagnostics.",

    image:"assets/images/products/car-security.svg"
},

{
    title:"IoT Development Board",

    category:"Embedded",

    status:"Prototype",

    description:
    "High-performance embedded controller for IoT applications.",

    image:"assets/images/products/iot-board.svg"
}

];


/*=========================================================
 CREATE PRODUCT CARDS
=========================================================*/

export function loadFeaturedProducts(){

    const container =
        document.getElementById("featuredProducts");

    if(!container) return;

    container.innerHTML="";

    products.forEach(product=>{

        container.innerHTML+=`

        <div class="col-lg-4">

            <div class="solution-card">

                <div class="solution-image">

                    <img src="${product.image}"
                         class="img-fluid">

                </div>

                <span class="status-badge">

                    ${product.status}

                </span>

                <h4>${product.title}</h4>

                <h6>${product.category}</h6>

                <p>

                    ${product.description}

                </p>

                <a href="#"
                   class="learn-more">

                   Learn More →

                </a>

            </div>

        </div>

        `;

    });

}