let URL = '/data/plants.json'

const WEATER_API = "https://geocoding-api.open-meteo.com/v1/search";


async function fetchApi(url) {
    try {
        const respons = await fetch(url)
        console.log(respons.status);
        if (!respons.ok) {
            let problem = await respons.json();
            throw new Error(problem.message);
        }
        const data = await respons.json()
        return data.plants
    }
    catch (err) {
        Swal.fire({
            title: 'Error!',
            text: 'Ops somthing went wrong !!',
            icon: 'error',
            confirmButtonText: 'Try again'
        })
        return
    }
}
fetchApi(URL)