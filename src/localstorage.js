const KEY = "plants";

function readDataFromLS(){
    return JSON.parse(localStorage.getItem(KEY)) || [];
}

function saveDataToLS(newDataItems){
    localStorage.setItem(KEY, JSON.stringify(newDataItems)) ;
}