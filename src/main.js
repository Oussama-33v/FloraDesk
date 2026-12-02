let plants = [];

function creatCartForPlants(plants) {
    const plantsCountainer = document.getElementById('all-products');
    plants.forEach(plant => {
        let plantCart = displayPlant(plant);
        plantsCountainer.innerHTML += plantCart;
    })
}