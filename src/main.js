const filtersCountainer = document.getElementById('filters-section');
const categoriesCountainer = document.getElementById('categories');
const searchByinput = document.getElementById('searchByPlantName');
const removeFiltersBtns = document.getElementById('remove-filters-btns');


const categories = [];
let items = readDataFromLS();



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
    plantsCountainer.innerHTML = '';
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
}

function addCatigoriesToDropDawn(categories) {
    categories.forEach(category => {
        let option = document.createElement('option')
        option.textContent = category
        categoriesCountainer.appendChild(option)
    })
}


categoriesCountainer.addEventListener('change', () => {

    let datafilred = advancedSearchHandler();
    console.log(datafilred);

    creatCartForPlants(datafilred);

});



searchByinput.addEventListener('input', () => {
    let datafilred = advancedSearchHandler();
    console.log(datafilred);

    creatCartForPlants(datafilred);
})


function advancedSearchHandler() {
    let categoryValue = categoriesCountainer.value
    let searchByPlantName = searchByinput.value.toLowerCase();
    let searchBySietificetName = searchByinput.value.toLowerCase();

    let itemsFiltred = items.filter(item => {
        let matchNames = item.name.toLowerCase().includes(searchByPlantName) || item.scientificName.toLowerCase().includes(searchBySietificetName);
        let matchCategories = (categoryValue == 'All' || item.category == categoryValue);
        return matchNames && matchCategories;
    });
    return itemsFiltred
}

function resetFilters() {
    removeFiltersBtns.addEventListener('click', () => {
        filtersCountainer.reset()

    });
}