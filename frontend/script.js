const deleteCity = async (id) => {
    try {
        const response = await fetch('http://localhost:5000/api/cities/' + id, {
            method: 'DELETE'
        });

        if (response.status == 200) {
            fetchCities();
        }
    } catch (error) {
        console.log(error);
    }
};

const fetchCities = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/cities');
        const data = await response.json();
        populateTable(data);
    } catch (error) {
        console.error('Error fetching cities:', error);
    }
};

const populateTable = (data) => {
    const table = document.getElementById('cities-table');
    data.forEach((item) => {
        const row = document.createElement('tr');

        const idColumn = document.createElement('td');
        idColumn.innerHTML = `<a href="city.html">${item.id}</a>`;
        idColumn.onclick = () => {
            sessionStorage.setItem('cityId', item.id);
        };
        row.appendChild(idColumn);

        const nameColumn = document.createElement('td');
        nameColumn.textContent = item.city;
        row.appendChild(nameColumn);

        const countryColumn = document.createElement('td');
        countryColumn.textContent = item.country;
        row.appendChild(countryColumn);

        const deleteColumn = document.createElement('td');
        deleteColumn.className = 'column-delete';
        const deleteButton = document.createElement('button');
        deleteButton.innerText = "x";
        deleteButton.onclick = () => {
            deleteCity(item.id);
        }
        deleteColumn.appendChild(deleteButton);
        row.appendChild(deleteColumn);

        table.appendChild(row);
    });
};

fetchCities();

const addCity = async (city) => {
    try {
        const response = await fetch('http://localhost:5000/api/cities',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(city)
            });

        if (response.status == 200) {

            fetchCities();
        }
    } catch (error) {
        console.log(error);
    }
};

const form = document.getElementById('city-form');
form.addEventListener('submit', (event) => {
    event.preventDefault();

    console.log('form.elements:', form.elements);

    const city = {
        city: form.elements['city'].value,
        country: form.elements['country'].value
    }

    addCity(city);

    form.elements['city'].value = "";
    form.elements['country'].value = "";
});