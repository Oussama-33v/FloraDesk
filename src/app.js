async function initApp() {
    let respons = await fetchApi(URL);
    saveDataToLS(respons)
    let data = await readDataFromLS()
    creatCartForPlants(data);
    getAllCategories(data)
    KPIsHandller(data)
}

initApp()