async function initApp() {
    let respons = await fetchApi(URL);
    plants = respons
    
    creatCartForPlants(plants)
}
initApp()