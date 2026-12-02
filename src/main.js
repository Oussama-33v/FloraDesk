const filtersCountainer = document.getElementById('filters-section')
const categories = [];


function creatCartForPlants(plants) {
    const plantsCountainer = document.getElementById('all-products');
    plants.forEach(plant => {
        let plantCart = displayPlant(plant);
        plantsCountainer.innerHTML += plantCart;
    })
}

function getAllCategories(data) {
    data.forEach(item =>{
        if (!categories.includes(item.category)) {
            categories.push(item.category)
        }
    })
    addCatigoriesToDropDawn(categories);
    return;
}

function addCatigoriesToDropDawn(categories) {
    const categoriesCountainer = document.getElementById('categories')
    categories.forEach(category =>{
        let option = document.createElement('option')
        option.textContent = category
        categoriesCountainer.appendChild(option)     
    })
    return;
}
