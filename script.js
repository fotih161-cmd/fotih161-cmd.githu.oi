
/* ALL HOUSE INFORMATION */

const houses = [

    {
        id: 1,
        name: "Zamonaviy hashamatli uy",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
        startingPrice: "$250,000",
        finalPrice: "$230,000",
        location: "Toshkent, Olmazor, Hasanboy",
        rooms: 6,
        area: 320,
        bedrooms: 4,
        bathrooms: 2,
        kitchen: 1,
        livingRoom: 1,
        description: "Zamonaviy dizaynga ega, katta va shinam hovlili uy. Oilaviy yashash uchun barcha qulayliklar mavjud."
    },

    {
        id: 2,
        name: "Zamonaviy villa",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
        startingPrice: "$300,000",
        finalPrice: "$280,000",
        location: "Toshkent, Yunusobod",
        rooms: 7,
        area: 400,
        bedrooms: 5,
        bathrooms: 3,
        kitchen: 1,
        livingRoom: 1,
        description: "Keng hovli, zamonaviy oshxona va oilaviy dam olish uchun qulay xonalar."
    },

    {
        id: 3,
        name: "Oilaviy zamonaviy uy",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
        startingPrice: "$180,000",
        finalPrice: "$165,000",
        location: "Toshkent, Chilonzor",
        rooms: 5,
        area: 250,
        bedrooms: 3,
        bathrooms: 2,
        kitchen: 1,
        livingRoom: 1,
        description: "Shinam va yorug' uy. Oilaviy hayot uchun barcha kerakli xonalar mavjud."
    },

    {
        id: 4,
        name: "Katta hashamatli hovli",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
        startingPrice: "$400,000",
        finalPrice: "$375,000",
        location: "Toshkent, Mirzo Ulug'bek",
        rooms: 8,
        area: 500,
        bedrooms: 5,
        bathrooms: 3,
        kitchen: 1,
        livingRoom: 2,
        description: "Katta oila uchun mo'ljallangan hashamatli uy. Keng xonalar va chiroyli hovli."
    },

    {
        id: 5,
        name: "Minimalistik zamonaviy uy",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000",
        startingPrice: "$220,000",
        finalPrice: "$205,000",
        location: "Toshkent, Sergeli",
        rooms: 5,
        area: 280,
        bedrooms: 3,
        bathrooms: 2,
        kitchen: 1,
        livingRoom: 1,
        description: "Minimalistik uslubdagi chiroyli uy. Yorug' xonalar va zamonaviy interyer."
    },

    {
        id: 6,
        name: "Premium oilaviy villa",
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1000",
        startingPrice: "$500,000",
        finalPrice: "$470,000",
        location: "Toshkent, Yashnobod",
        rooms: 9,
        area: 600,
        bedrooms: 6,
        bathrooms: 3,
        kitchen: 1,
        livingRoom: 2,
        description: "Premium darajadagi villa. Katta oila uchun keng va qulay yashash joyi."
    },

    {
        id: 7,
        name: "Chiroyli zamonaviy hovli",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
        startingPrice: "$275,000",
        finalPrice: "$260,000",
        location: "Toshkent, Shayxontohur",
        rooms: 6,
        area: 350,
        bedrooms: 4,
        bathrooms: 2,
        kitchen: 1,
        livingRoom: 1,
        description: "Shinam hovli va qulay xonalarga ega zamonaviy oilaviy uy."
    },

    {
        id: 8,
        name: "Keng zamonaviy uy",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
        startingPrice: "$350,000",
        finalPrice: "$325,000",
        location: "Toshkent, Uchtepa",
        rooms: 7,
        area: 450,
        bedrooms: 4,
        bathrooms: 3,
        kitchen: 1,
        livingRoom: 2,
        description: "Keng va yorug' xonalar, zamonaviy oshxona va qulay yashash sharoitlari."
    }

];


/* DISPLAY ALL HOUSES */

const container = document.getElementById("housesContainer");

houses.forEach(house => {

    container.innerHTML += `

        <div class="house-card">

            <img
                src="${house.image}"
                class="house-image"
                alt="${house.name}"
            >

            <div class="house-info">

                <h3>${house.name}</h3>

                <p class="house-location">
                    📍 ${house.location}
                </p>

                <p class="house-price">
                    ${house.startingPrice}
                </p>

                <button
                    class="details-btn"
                    onclick="showDetails(${house.id})"
                >
                    Tafsilotlar
                </button>

            </div>

        </div>

    `;

});


/* LOGIN SYSTEM - DEMO */

let registerMode = false;
let pendingHouse = null;

function openLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("loginModal").style.display = "none";
}

function switchMode() {

    registerMode = !registerMode;

    document.getElementById("authTitle").innerText =
        registerMode ? "Ro'yxatdan o'tish" : "Tizimga kirish";

    document.getElementById("authDescription").innerText =
        registerMode ? "Yangi hisob yarating" : "Hisobingizga kiring";

    document.getElementById("authSubmit").innerText =
        registerMode ? "Ro'yxatdan o'tish" : "Kirish";

    document.querySelector(".name-field").style.display =
        registerMode ? "block" : "none";

    document.querySelector(".name-field").required = registerMode;

    document.getElementById("switchAuth").innerHTML =
        registerMode
        ? 'Hisobingiz bormi? <span onclick="switchMode()">Kirish</span>'
        : 'Hisobingiz yo\'qmi? <span onclick="switchMode()">Ro\'yxatdan o\'tish</span>';

    document.getElementById("authMessage").innerText = "";

}


/* LOGIN / REGISTER FORM */

document.getElementById("authForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const name = document.getElementById("customerName").value;

    if (!email || password.length < 6) {
        document.getElementById("authMessage").innerText =
            "Ma'lumotlarni to'g'ri kiriting.";
        return;
    }

    if (registerMode && !name.trim()) {
        return;
    }

    // Demonstration only: this does not create a real secure account.
    sessionStorage.setItem("customerLoggedIn", "true");
    sessionStorage.setItem("customerEmail", email);

    closeModal();

    document.getElementById("loginMessage");

    if (pendingHouse !== null) {

        const houseId = pendingHouse;
        pendingHouse = null;

        showDetails(houseId);

    } else {

        alert("Tizimga muvaffaqiyatli kirdingiz!");

    }

});


/* SHOW FULL HOUSE DETAILS */

function showDetails(id) {

    const loggedIn =
        sessionStorage.getItem("customerLoggedIn");

    if (loggedIn !== "true") {

        pendingHouse = id;

        openLogin();

        alert("Tafsilotlarni ko'rish uchun avval tizimga kiring!");

        return;
    }

    const house = houses.find(item => item.id === id);

    document.getElementById("detailsInformation").innerHTML = `

        <h2>${house.name}</h2>

        <img
            src="${house.image}"
            class="details-photo"
            alt="${house.name}"
        >

        <div class="detail-row">
            <strong>Boshlang'ich narx:</strong>
            ${house.startingPrice}
        </div>

        <div class="detail-row">
            <strong>Yakuniy narx:</strong>
            ${house.finalPrice}
        </div>

        <div class="detail-row">
            <strong>Manzil:</strong>
            ${house.location}
        </div>

        <div class="detail-row">
            <strong>Umumiy xonalar:</strong>
            ${house.rooms} ta
        </div>

        <div class="detail-row">
            <strong>Yotoqxonalar:</strong>
            ${house.bedrooms} ta
        </div>

        <div class="detail-row">
            <strong>Mehmonxonalar:</strong>
            ${house.livingRoom} ta
        </div>

        <div class="detail-row">
            <strong>Oshxona:</strong>
            ${house.kitchen} ta
        </div>

        <div class="detail-row">
            <strong>Hammom:</strong>
            ${house.bathrooms} ta
        </div>

        <div class="detail-row">
            <strong>Umumiy maydon:</strong>
            ${house.area} m²
        </div>

        <div class="details-description">
            <strong>Uy haqida:</strong><br><br>
            ${house.description}
        </div>

    `;

    document.getElementById("detailsModal").style.display = "flex";

}


/* CLOSE HOUSE DETAILS */

function closeDetails() {

    document.getElementById("detailsModal").style.display = "none";

}


/* CLOSE MODALS WHEN CLICKING OUTSIDE */

window.addEventListener("click", function(e) {

    if (e.target.id === "loginModal") {
        closeModal();
    }

    if (e.target.id === "detailsModal") {
        closeDetails();
    }

});