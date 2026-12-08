const filtersCountainer = document.getElementById('filters-section');
const categoriesCountainer = document.getElementById('categories');
const searchByinput = document.getElementById('searchByPlantName');
const sortValuesDrpDown = document.getElementById('sortValuesDrpDown');
const removeFiltersBtns = document.getElementById('remove-filters-btns');
const plantsContainer = document.getElementById('all-products');


const AddPlantBtn = document.getElementById('formSubmetBtn');
const newPlantForm = document.querySelectorAll('#new-plant-infos');
const plantCategory = document.getElementById('category');

const plantName = document.getElementById('plantName');
const plantSeantificTime = document.getElementById('plantSeantificTime');
const exposotionInput = document.getElementById('exposition-Input');
const wateringInput = document.getElementById('wateringInput');
const plantPrice = document.getElementById('plantPrice');
const plantQuantity = document.getElementById('plantQuantity');
const plantImage = document.getElementById('plantImage');

const plantForm = addPlantDialog.querySelector('form');

let items = readDataFromLS();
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
    saveDataToLS(filteredItems)
    creatCartForPlants(filteredItems);
    KPIsHandller(filteredItems)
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
        creatCartForPlants(items)
        KPIsHandller(items)
    });
}



// document.getElementById('remove-filters-btns').addEventListener('click', (e) => {
//     e.preventDefault();
//     categoriesCountainer.value = 'Default';
//     searchByinput.value = '';
//     sortValuesDrpDown.value = 'Default';
//     creatCartForPlants(items);

// });


let editButton = null;

plantsContainer.addEventListener('click', (event) => {
    let deleteBtn = event.target.classList.contains('delete-plant');
    let editBtn = event.target.classList.contains('modify-plant');

    if (!(deleteBtn || editBtn)) return;

    let plantId = event.target.closest('[data-id]').dataset.id;

    if (deleteBtn) {
        let items = readDataFromLS();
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
                KPIsHandller(items);
                Swal.fire({
                    title: "Deleted!",
                    text: "Plant has been deleted.",
                    icon: "success"
                });
            }
        });
    }

    if (editBtn) {
        let items = readDataFromLS();
        let plant = items.find(plant => plant.id === plantId);

        if (!plant) return;

        editButton = plantId;

        plantName.value = plant.name;
        plantSeantificTime.value = plant.scientificName;
        plantCategory.value = plant.category;
        exposotionInput.value = plant.exposition;
        wateringInput.value = plant.watering;
        plantPrice.value = plant.price;
        plantQuantity.value = plant.quantity;
        plantImage.value = plant.image


        AddPlantBtn.textContent = 'Edit';
        addPlantDialog.showModal();
    }
});


const plantRegexRules = {
    name: /^[a-zA-ZÀ-ÿ\s'-]{2,40}$/,
    scientificName: /^[a-zA-ZÀ-ÿ\s'.-]{2,50}$/,
    exposition: /^[a-zA-ZÀ-ÿ\s,-]{2,30}$/,
    watering: /^[a-zA-ZÀ-ÿ\s,-]{2,30}$/,
    price: /^(?:[1-9]\d*(?:\.\d{1,2})?|0?\.\d{1,2})$/, // Positive number > 0
    quantity: /^\d+$/, // Whole number 0 or greater
    image: /^(https?:\/\/).+/i // Starts with http:// or https://
};

function validatePlantForm(inputs) {
    for (let input of inputs) {
        const value = input.value.trim();
        const rule = plantRegexRules[input.name];

        if (rule && !rule.test(value)) {
            Swal.fire({
                target: document.getElementById('add-plant-dialog'),
                icon: 'error',
                title: 'Invalid Input',
                text: `Please enter a valid ${input.name}.`
            });
            input.focus();
            return false;
        }
    }

    if (plantCategory.value === 'default' || !plantCategory.value) {
        Swal.fire({
            target: document.getElementById('add-plant-dialog'),
            icon: 'error',
            title: 'Missing Category',
            text: 'Please select a plant category.'
        });
        return false;
    }
    return true;
}


AddPlantBtn.addEventListener('click', (event) => {
    event.preventDefault();
    let inputs = plantForm.querySelectorAll('input');
    if (!validatePlantForm(inputs)) {
        return;
    }

    if (editButton !== null) {
        let items = readDataFromLS();
        editPlapntInfos(items, editButton);

        saveDataToLS(items);
        creatCartForPlants(items);
        KPIsHandller(items);

        resetFormState();
        addPlantDialog.close();
    } else {
        Swal.fire({
            target: document.getElementById('add-plant-dialog'),
            title: 'Save changes?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, save'
        }).then((result) => {
            if (result.isConfirmed) {
                addaNewPlantToInventory(inputs);
                resetFormState();
                closeDialog();

                document.body.style.overflow = '';
                document.documentElement.style.overflow = '';
                document.body.classList.remove('swal2-shown', 'swal2-height-auto');
            }
        });
    }
});

addPlantDialog.addEventListener('close', resetFormState);

function resetFormState() {
    editButton = null;
    AddPlantBtn.textContent = 'Submit';
    plantForm.reset();
}

function editPlapntInfos(plants, plantId) {
    plants.forEach((plant) => {
        if (plant.id === plantId) {
            plant.name = plantName.value;
            plant.scientificName = plantSeantificTime.value;
            plant.category = plantCategory.value;
            plant.exposition = exposotionInput.value;
            plant.watering = wateringInput.value;
            plant.quantity = Number(plantQuantity.value);
            plant.price = Number(plantPrice.value);
            plant.image = plantImage.value
        }
    });
}

function removePlantFromInventory(plants, plantId) {
    let newItems = plants.filter(item => item.id !== plantId);
    saveDataToLS(newItems);
    return newItems;
}

function addaNewPlantToInventory(inputs) {
    let items = readDataFromLS();
    let newPlant = {
        id: Date.now().toString()
    };

    inputs.forEach(input => {
        newPlant[input.name] = input.value;
    });

    newPlant.category = plantCategory.value;
    newPlant.quantity = Number(newPlant.quantity);
    newPlant.price = Number(newPlant.price);

    items.push(newPlant);
    saveDataToLS(items);
    creatCartForPlants(items);
    KPIsHandller(items);
}

function detectLowStock(stock) {
    if (stock == 0) {
        return {
            text: 'Sold out',
            classes: 'bg-red-100 text-red-700 border-red-300'
        }
    }
    if (20 >= stock && stock >= 1) {
        return {
            text: stock + ' Low stock',
            classes: 'bg-amber-100 text-amber-800 border-amber-300'
        }
    }
    return {
        text: stock + ' Unit in stock',
        classes: 'bg-green-100 text-green-700 border-green-300'
    };
}