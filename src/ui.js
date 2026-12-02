function displayPlant(plant) {
    if (!plant) {
        return `<div> plant not found</div>`
    }
    return `
        <li id="product-card"
            class="h-screen border bg-[#F3F6F4] rounded-2xl flex flex-col overflow-hidden ">
            <div
                class="w-flil h-[60%] bg-[url('https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80')] bg-cover bg-center">
                <div class="flex mt-4 ml-2 mr-2 justify-between items-center font-mono">
                    <span class="bg-green-400 rounded-2xl p-1">Available</span>
                    <span class="bg-[#F3F6F4] rounded-2xl p-1">Aromatique</span>
                </div>
            </div>
            <article class=" h-[40%] m-3 rounded-2xl bg-white p-3 flex flex-col justify-between  font-bold">
                <div class="grid gap-2">
                    <div class="flex items-center justify-between">
                        <h2 id="unitName" class="font-bold text-2xl text-green-600">Menthe Verte</h2>
                        <span id="unitPrice" class="text-4xl font-bold text-[#EFBF04]">15DH</span>
                    </div>
                    <span id="unitScientificName" class="italic">Mentha spicata</span>
                </div>

                <div class="flex text-gray-500 items-center justify-between">
                    <div class="flex items-center gap-2">
                        <i class="bi bi-cloud-sun-fill"></i>
                        <span id="exposition">Mi-ombre</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <i class="bi bi-droplet-fill"></i>
                        <span id="watering">Fréquent</span>
                    </div>
                </div>
                <div
                    class="flex flex-col items-center p-2 font-bold text-xl border rounded-2xl gap-2 bg-[#F3F6F4]">
                    <div class="flex items-center gap-3">
                        <i class="bi bi-truck"></i>
                        <p>46 unit in stock</p>
                    </div>

                </div>
                <div id="cart-btns" class="flex items-center justify-between gap-4">
                    <buttons
                        class="w-full p-3 flex gap-3 rounded-2xl text-blue-500 border border-blue-500 hover:bg-blue-400 hover:text-white ">
                        <i class="bi bi-pencil-square"></i>Edit
                    </buttons>
                    <buttons
                        class="w-full p-3 flex gap-3 rounded-2xl text-red-500 border border-red-500 hover:bg-red-400 hover:text-white ">
                        <i class="bi bi-trash-fill"></i>Delete
                    </buttons>
                </div>
            </article>
        </li>
    `
}