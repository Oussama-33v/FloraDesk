function displayPlant(plant) {
    if (!plant) {
        return `<div class="w-full h-screen grid items-center">
                    <span class="font-bold text-black text-3xl"> plant not found </span>
                </div>
            `;
    }

    const stockStatus = detectLowStock(plant.quantity);

    return `
        <li id="product-card" data-id="${plant.id}"
            class="h-screen border bg-[#F3F6F4] rounded-2xl flex flex-col overflow-hidden ">
            <div
                class="w-full h-[60%] bg-[url(${plant.image})] bg-cover bg-center">
                <div class="flex mt-4 ml-2 mr-2 justify-between items-center font-mono">
                    <span class="bg-green-400 rounded-2xl p-1">Available</span>
                    <span class="bg-[#F3F6F4] rounded-2xl p-1">${plant.category}</span>
                </div>
            </div>
            <article class=" h-[40%] m-3 rounded-2xl bg-white p-3 flex flex-col justify-between font-bold">
                <div class="grid gap-2">
                    <div class="flex items-center justify-between">
                        <h2 id="unitName" class="font-bold text-xl text-green-600">${plant.name}</h2>
                        <span id="unitPrice" class="text-3xl font-bold text-[#EFBF04]">${plant.price}DH</span>
                    </div>
                    <span id="unitScientificName" class="italic">${plant.scientificName}</span>
                </div>

                <div class="flex text-gray-500 items-center justify-between">
                    <div class="flex items-center gap-2">
                        <i class="bi bi-cloud-sun-fill"></i>
                        <span id="exposition">${plant.exposition}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <i class="bi bi-droplet-fill"></i>
                        <span id="watering">${plant.watering}</span>
                    </div>
                </div>

                <!-- Dynamic background & text color applied here -->
                <div class="flex flex-col items-center p-2 font-bold text-xl border rounded-2xl gap-2 ${stockStatus.classes}">
                    <div class="flex items-center gap-3">
                        <i class="fa-solid fa-boxes-stacked"></i>
                        <p>${stockStatus.text}</p>
                    </div>
                </div>

                <div id="cart-btns" class="flex items-center justify-between gap-4">
                    <button
                        class="modify-plant w-full p-3 flex gap-3 rounded-2xl text-blue-500 border border-blue-500 hover:bg-blue-400 hover:text-white ">
                        <i class="bi bi-pencil-square"></i>Edit
                    </button>
                    <button
                        class="delete-plant w-full p-3 flex gap-3 rounded-2xl text-red-500 border border-red-500 hover:bg-red-400 hover:text-white ">
                        <i class="bi bi-trash-fill"></i>Delete
                    </button>
                </div>
            </article>
        </li>
    `;
}