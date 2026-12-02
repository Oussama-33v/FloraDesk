const filtersCountainer = document.getElementById('filters-section')
const categories = [];


function KPIsHandller(data) {
    const unitsCountBlock = document.getElementById('units-count');
    const referencesCount = document.getElementById('references-count');
    const totalFinancialKpi = document.getElementById('total-financial');

    referencesCount.textContent = data.length;

    let totalUnits = data.reduce((acc, plant) => {
        return acc + plant.quantity
    }, 0)

    unitsCountBlock.textContent = totalUnits

    let totalFinancial = data.reduce((acc, plant) => {
        return acc + (plant.price * plant.quantity)
    }, 0)
    totalFinancialKpi.textContent = totalFinancial
}

function creatCartForPlants(plants) {
    const plantsCountainer = document.getElementById('all-products');
    plants.forEach(plant => {
        let plantCart = displayPlant(plant);
        plantsCountainer.innerHTML += plantCart;
    })
}

function getAllCategories(data) {
    data.forEach(item => {
        if (!categories.includes(item.category)) {
            categories.push(item.category)
        }
    })
    addCatigoriesToDropDawn(categories);
    return;
}

function addCatigoriesToDropDawn(categories) {
    const categoriesCountainer = document.getElementById('categories')
    categories.forEach(category => {
        let option = document.createElement('option')
        option.textContent = category
        categoriesCountainer.appendChild(option)
    })
    return;
}
