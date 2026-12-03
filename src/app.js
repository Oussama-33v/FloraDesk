let data = []
async function initApp() {
    let respons = await fetchApi(URL);
    saveDataToLS(respons)
     data = readDataFromLS()
    creatCartForPlants(data);
    getAllCategories(data)
    KPIsHandller(data)
    resetFilters();
}

initApp()