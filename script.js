// ===== JavaScript - Dynamic Menu for Hammer Coffee & Pastry =====

// Add class to body to indicate JS is active
document.body.classList.add('js-active');

// ===== MENU DATA OBJECT - EASILY EDITABLE =====
const menuData = {
    cakes: [
        { name: "Boxegna (custard-filled cream puff)", price: 80 },
        { name: "Mille feuille", price: 80 },
        { name: "Custard cake", price: 80 },
        { name: "Chocolate cake", price: 80 },
        { name: "Chocolate custard cake",price: 80 },
        { name: "Banana cake", price: 200 },
        { name: "English cake", price: 200 },
        { name: "Brownie cake", price: 250 },
        { name: "Croissant" , price: 250 },
        { name: "Chocolate croissant", price: 270 },
        { name: "Chocolate chip cookie", price: 150 },
        { name :"Brioche bread", price:150}
    ],
    tortas: [
        { name: "1kg Mille feuille", price: 3500 },
        { name: "1kg Custard cake", price: 3000 },
        { name: "1kg Chocolate cake", price: 2500 }
    ],
    drinks: {
        hotTea: [
            { name: "TEA", price: 110 },
            { name: "GREEN TEA", price: 110 },
            { name: "GINGER TEA", price: 150 },
            { name: "GINGER WITH HONEY", price: 180 },
            { name: "SPECIAL TEA", price: 250 },
            { name: "HOT CHOCOLATE", price: 300 },
            { name: "PEANUT TEA", price: 180 },
            { name: "TEA LATTE", price: 290 },
            { name: "HOT MILK", price:280 },
            { name: "LEMON TEA", price: 130 }
        ],
        espresso: [
            { name: "NORMAL COFFEE", price: 150 },
            { name: "ESPRESSO", price: 200 },
            { name: "DOUBLE ESPRESSO", price: 250 },
            { name: "SYPHON COFFEE", price: 200 },
            { name: "TEA ESPRESSO", price: 130 },
            { name: "MACCHIATO", price: 200 },
            { name: "DOUBLE MACCHIATO", price: 300 },
            { name: "FASTING MACCHIATO", price: 300 },
            { name: "CAFÉ LATTE", price: 300 },
            { name: "CAPPUCCINO", price: 300 },
            { name: "PEANUT COFFEE", price: 200 },
            { name: "AMERICANO", price: 210}, 
            { name: "CARAMEL MACCHIATO", price: 220}
        ],
        coldDrinks: [
            { name: "COLD MILK",  price: 270 },
            { name: "ICED LATTE", price: 300 },
            { name: "FASTING ICED LATTE", price: 400 },
            { name: "ICED COFFEE", price: 200 },
            { name: "ICED TEA", price: 150 },
            { name: "ICED AMERICANO",price:220 },
            { name: "WATER", price: 100 },
            { name: "CHOCOLATE ICED LATTE", price: 350},
            { name: "CARAMEL ICED LATTE",price: 350},
            { name:"ICED MATCHA LATTE", price: 480},
            { name :"ICED MATCHA", price: 450},
            { name : "ICED CARAMEL MATCHA", price: 500},
            { name : "ICED VANILLA MATCHA" , price: 500},
            { name : "ICED STRAWBERRY MATCHA" ,price :500},
            { name : "ICED FASTING MATCHA " , price :700},  
            { name : "ICED MOCHA LATTE", price :400},
            { name : "MATCHA LATTE",price :400},
             { name : "MOCHA LATTE" , price :350},
            { name : "VANILLA LATTE", price :350},
             { name :"CARAMEL LATTE", price :350},
            { name :"ICED MATCHA COFFEE", price :500},
        ]
    },
    footer: "✧ Sweet cakes, strong coffee and a bright day. ✧"
};

// ===== FUNCTION TO CREATE MENU ITEM HTML =====
function createMenuItem(item) {
    const li = document.createElement('li');
    li.className = 'menu-item';
    
    const nameSpan = document.createElement('span');
    nameSpan.className = 'item-name';
    nameSpan.textContent = item.name;
    
    const priceSpan = document.createElement('span');
    priceSpan.className = 'item-price';
    // FIXED: Added backticks for template literal
    priceSpan.textContent = `${item.price} Br`;
    
    li.appendChild(nameSpan);
    li.appendChild(priceSpan);
    
    return li;
}

// ===== FUNCTION TO CREATE SUBSECTION =====
function createSubsection(title, items) {
    const subsection = document.createElement('div');
    subsection.className = 'subsection';
    
    const titleEl = document.createElement('h3');
    titleEl.className = 'subsection-title';
    titleEl.textContent = title;
    subsection.appendChild(titleEl);
    
    const ul = document.createElement('ul');
    ul.className = 'menu-items';
    
    items.forEach(item => {
        ul.appendChild(createMenuItem(item));
    });
    
    subsection.appendChild(ul);
    return subsection;
}

// ===== BUILD THE COMPLETE DYNAMIC MENU =====
function buildDynamicMenu() {
    const dynamicMenu = document.getElementById('dynamicMenu');
    if (!dynamicMenu) return;
    
    // Clear any existing content
    dynamicMenu.innerHTML = '';
    
    // ===== PASTRIES SECTION =====
    const pastriesSection = document.createElement('section');
    pastriesSection.className = 'menu-section';
    
    const pastriesTitle = document.createElement('h2');
    pastriesTitle.className = 'section-title';
    pastriesTitle.textContent = 'PASTRIES';
    pastriesSection.appendChild(pastriesTitle);
    
    const pastriesUl = document.createElement('ul');
    pastriesUl.className = 'menu-items';
    
    menuData.cakes.forEach(cake => {
        pastriesUl.appendChild(createMenuItem(cake));
    });
    
    pastriesSection.appendChild(pastriesUl);
    dynamicMenu.appendChild(pastriesSection);
    
    // ===== TORTAS SECTION =====
    const tortasSection = document.createElement('section');
    tortasSection.className = 'menu-section';
    
    const tortasTitle = document.createElement('h2');
    tortasTitle.className = 'section-title';
    tortasTitle.textContent = 'TORTAS (WHOLE CAKES)';
    tortasSection.appendChild(tortasTitle);
    
    const tortasUl = document.createElement('ul');
    tortasUl.className = 'menu-items';
    
    menuData.tortas.forEach(torta => {
        tortasUl.appendChild(createMenuItem(torta));
    });
    
    tortasSection.appendChild(tortasUl);
    dynamicMenu.appendChild(tortasSection);
    
    // ===== DRINKS SECTION =====
    const drinksSection = document.createElement('section');
    drinksSection.className = 'menu-section';
    
    const drinksTitle = document.createElement('h2');
    drinksTitle.className = 'section-title';
    drinksTitle.textContent = 'DRINKS';
    drinksSection.appendChild(drinksTitle);
    
    // Add Hot Tea subsection
    drinksSection.appendChild(createSubsection('HOT TEA', menuData.drinks.hotTea));
    
    // Add Espresso & Coffee subsection
    drinksSection.appendChild(createSubsection('ESPRESSO & COFFEE', menuData.drinks.espresso));
    
    // Add Cold Drinks subsection
    drinksSection.appendChild(createSubsection('COLD DRINKS', menuData.drinks.coldDrinks));
    
    dynamicMenu.appendChild(drinksSection);
    
    // ===== FOOTER =====
    const footer = document.createElement('div');
    footer.className = 'menu-footer';
    
    const footerP = document.createElement('p');
    footerP.textContent = menuData.footer;
    footer.appendChild(footerP);
    
    dynamicMenu.appendChild(footer);
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
    buildDynamicMenu();
});

// ===== HELPER FUNCTIONS FOR FUTURE UPDATES =====
window.updateMenu = {
    addCake: function(name, price) {
        menuData.cakes.push({ name, price });
        buildDynamicMenu();
    },
    addTorta: function(name, price) {
        menuData.tortas.push({ name, price });
        buildDynamicMenu();
    },
    addHotTea: function(name, price) {
        menuData.drinks.hotTea.push({ name, price });
        buildDynamicMenu();
    },
    addEspresso: function(name, price) {
        menuData.drinks.espresso.push({ name, price });
        buildDynamicMenu();
    },
    addColdDrink: function(name, price) {
        menuData.drinks.coldDrinks.push({ name, price });
        buildDynamicMenu();
    }
};
