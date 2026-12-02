let URL = '/data/plants.json'


async function fetchApi(url) {
    try {
        const respons = await fetch(url)
        console.log(respons.status);
        if (!respons.ok) {
            let problem = await respons.json();
            throw new Error(problem.message);
        }
        const data = await respons.json() 
        console.log(data);
        
    }
    catch (err) {
        Swal.fire({
            title: 'Error!',
            text: 'Ops somthing went wrong !!',
            icon: 'error',
            confirmButtonText: 'Try again'
        })
        console.error(err);
    }
}

fetchApi(URL)