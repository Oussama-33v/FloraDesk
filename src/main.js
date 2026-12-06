const filtersCountainer = document.getElementById('filters-section');
const categoriesCountainer = document.getElementById('categories');
const searchByinput = document.getElementById('searchByPlantName');
const sortValuesDrpDown = document.getElementById('sortValuesDrpDown');
const removeFiltersBtns = document.getElementById('remove-filters-btns');
const plantsContainer = document.getElementById('all-products');


const AddPlantBtn = document.getElementById('formSubmetBtn');
const newPlantForm = document.querySelectorAll('#new-plant-infos');
const plantCategory = document.getElementById('category');

console.log(newPlantForm);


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
    addCatigoriesToDropDawn(categories, categoriesCountainer);
    addCatigoriesToDropDawn(categories, plantCategory)
}

function addCatigoriesToDropDawn(categories, countainer) {
    categories.forEach(category => {
        let option = document.createElement('option')
        option.textContent = category
        countainer.appendChild(option)
    })
}


categoriesCountainer.addEventListener('change', advancedSearchHandler);
searchByinput.addEventListener('input', advancedSearchHandler);
sortValuesDrpDown.addEventListener('change', advancedSearchHandler);

function advancedSearchHandler() {
    const categoryValue = categoriesCountainer.value;
    const searchText = searchByinput.value.trim().toLowerCase();
    const sortBy = sortValuesDrpDown.value;

    let filteredItems = items.filter(item => {
        const matchesName =
            item.name.toLowerCase().includes(searchText) ||
            item.scientificName.toLowerCase().includes(searchText);

        const matchCategories =
            categoryValue === 'Default' ||
            categoryValue === 'All' ||
            item.category === categoryValue;

        return matchesName && matchCategories;
    });

    if (sortBy === 'Name (A - Z)') {
        filteredItems = sortPlantsByNameAsc(filteredItems);
    } else if (sortBy === 'Name (Z - A)') {
        filteredItems = sortPlantsByNameDesc(filteredItems);
    } else if (sortBy === 'Quantity') {
        filteredItems = sortPlantsByQuantity(filteredItems);
    } else if (sortBy === 'price') {
        filteredItems = sortPlantsByPrice(filteredItems);
    }

    creatCartForPlants(filteredItems);
}

function sortPlantsByNameAsc(plants) {
    return [...plants].sort((a, b) => a.name.localeCompare(b.name));
}

function sortPlantsByNameDesc(plants) {
    return [...plants].sort((a, b) => b.name.localeCompare(a.name));
}

function sortPlantsByQuantity(plants) {
    return [...plants].sort((a, b) => b.quantity - a.quantity);
}

function sortPlantsByPrice(plants) {
    return [...plants].sort((a, b) => a.price - b.price);
}

function resetFilters() {
    removeFiltersBtns.addEventListener('click', () => {
        filtersCountainer.reset()
    });
}



document.getElementById('remove-filters-btns').addEventListener('click', (e) => {
    e.preventDefault();
    categoriesCountainer.value = 'Default';
    searchByinput.value = '';
    sortValuesDrpDown.value = 'Default';
    creatCartForPlants(items);
});

plantsContainer.addEventListener('click', (event) => {
    let deleteBtn = event.target.classList.contains('delete-plant');
    let editBtn = event.target.classList.contains('modify-plant');
    let plantId = event.target.closest('[data-id]').dataset.id

    if (!(deleteBtn || editBtn)) return;

    if (deleteBtn) {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                items = removePlantFromInventory(items, plantId);
                creatCartForPlants(items);
                KPIsHandller(items)
                Swal.fire({
                    title: "Deleted!",
                    text: "Plant has been deleted.",
                    icon: "success"
                });
            }
        });

    };
})

function removePlantFromInventory(plants, plantId) {
    let newItems = plants.filter(itme => { return itme.id !== plantId });
    console.log(newItems.length);
    saveDataToLS(newItems);
    return newItems;
}

AddPlantBtn.addEventListener('click', (event) => {
    let form = event.target.closest('form');
    let inputs = form.querySelectorAll('input');
    Swal.fire({
        target: document.getElementById('add-plant-dialog'), // renders Swal inside the dialog's Top Layer
        title: 'Save changes?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes, save'
    }).then((result) => {
        if (result.isConfirmed) {
            addaNewPlantToInventory(inputs)
            closeDialog();
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
            document.body.classList.remove('swal2-shown', 'swal2-height-auto');
        }
    });
})

function addaNewPlantToInventory(inputs) {
    let newPlant = {};
    inputs.forEach(input => {
        newPlant[input.name] = input.value;
    })

    newPlant.category = plantCategory.value;

    items.push(newPlant);
    saveDataToLS(items);
    creatCartForPlants(items);
    KPIsHandller(items);
}

let textInputs = document.querySelectorAll('.text-input');
const numberInputs = document.querySelectorAll('.number-input');
const urlInputs =

    console.log(numberInputs);
