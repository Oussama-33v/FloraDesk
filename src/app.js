async function initApp() {
    let respons = await fetchApi(URL);
    saveDataToLS(respons.plants)
    creatCartForPlants(items);
    getAllCategories(items)
    KPIsHandller(items)
    resetFilters();
}

initApp()