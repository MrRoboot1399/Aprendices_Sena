let data = [
    {
        "codigoFicha": "3064975",
        "nombrePrograma": "ANÁLISIS Y DESARROLLO DE SOFTWARE",
        "nivelFormacion": "TECNÓLOGO",
        "estadoFicha": "En ejecución",
        "tipoDocumento": "CC",
        "numeroDocumento": "1061820969",
        "nombre": "JUAN FELIPE",
        "primerApellido": "GIRALDO",
        "segundoApellido": "ROJAS",
        "estadoAprendiz": "Formación"
    },
    {
        "codigoFicha": "3064975",
        "nombrePrograma": "ANÁLISIS Y DESARROLLO DE SOFTWARE",
        "nivelFormacion": "TECNÓLOGO",
        "estadoFicha": "En ejecución",
        "tipoDocumento": "CC",
        "numeroDocumento": "1061781134",
        "nombre": "YINA PAOLA",
        "primerApellido": "ANACONA",
        "segundoApellido": "",
        "estadoAprendiz": "Formación"
    },
    {
        "codigoFicha": "3064975",
        "nombrePrograma": "ANÁLISIS Y DESARROLLO DE SOFTWARE",
        "nivelFormacion": "TECNÓLOGO",
        "estadoFicha": "En ejecución",
        "tipoDocumento": "CC",
        "numeroDocumento": "1190544566",
        "nombre": "ANDERSON",
        "primerApellido": "MOSQUERA",
        "segundoApellido": "VEGA",
        "estadoAprendiz": "Formación"
    },
    {
        "codigoFicha": "3064975",
        "nombrePrograma": "ANÁLISIS Y DESARROLLO DE SOFTWARE",
        "nivelFormacion": "TECNÓLOGO",
        "estadoFicha": "En ejecución",
        "tipoDocumento": "CC",
        "numeroDocumento": "1061670800",
        "nombre": "CRISTIAN CAMILO",
        "primerApellido": "LARA",
        "segundoApellido": "MONTERO",
        "estadoAprendiz": "Formación"
    },
    {
        "codigoFicha": "3064975",
        "nombrePrograma": "ANÁLISIS Y DESARROLLO DE SOFTWARE",
        "nivelFormacion": "TECNÓLOGO",
        "estadoFicha": "En ejecución",
        "tipoDocumento": "TI",
        "numeroDocumento": "1059240331",
        "nombre": "CRISTIAN CAMILO",
        "primerApellido": "VELASCO",
        "segundoApellido": "PARRA",
        "estadoAprendiz": "Retiro Voluntario"
    },
    {
        "codigoFicha": "3064781",
        "nombrePrograma": "ANÁLISIS Y DESARROLLO DE SOFTWARE",
        "nivelFormacion": "TECNÓLOGO",
        "estadoFicha": "En ejecución",
        "tipoDocumento": "CC",
        "numeroDocumento": "1002771368",
        "nombre": "JOAN SEBASTIAN",
        "primerApellido": "SOTELO",
        "segundoApellido": "GUERRERO",
        "estadoAprendiz": "Formación"
    }
    // Add more data as needed to match the example
];

function populateFichas() {
    const select = document.getElementById('fichaSelect');
    const fichas = [...new Set(data.map(item => item.codigoFicha))].sort();
    fichas.forEach(ficha => {
        const option = document.createElement('option');
        option.value = ficha;
        option.textContent = ficha;
        select.appendChild(option);
    });
}

function login() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    if (password === 'adso3064975' && username !== '') {
        localStorage.setItem('username', username);
        document.getElementById('loginSection').classList.add('d-none');
        document.getElementById('mainSection').classList.remove('d-none');
        document.getElementById('userDisplay').textContent = username;
        populateFichas();
    } else {
        alert('Datos incorrectos. Verifique el nombre de usuario y contraseña.');
    }
}

function logout() {
    localStorage.clear();
    document.getElementById('mainSection').classList.add('d-none');
    document.getElementById('loginSection').classList.remove('d-none');
    document.getElementById('fichaSelect').value = '';
    document.getElementById('programa').value = '';
    document.getElementById('tbody').innerHTML = '';
}

function loadData() {
    const selectedFicha = document.getElementById('fichaSelect').value;
    if (!selectedFicha) return;

    const filtered = data.filter(item => item.codigoFicha === selectedFicha);
    if (filtered.length > 0) {
        const programa = filtered[0].nombrePrograma;
        document.getElementById('programa').value = programa;

        localStorage.setItem('codigoFicha', selectedFicha);
        localStorage.setItem('nombrePrograma', programa);
        localStorage.setItem('nivelFormacion', filtered[0].nivelFormacion);
        localStorage.setItem('estadoFicha', filtered[0].estadoFicha);
    }

    const tbody = document.getElementById('tbody');
    tbody.innerHTML = '';
    filtered.forEach(aprendiz => {
        const row = document.createElement('tr');
        if (aprendiz.estadoAprendiz === 'Retiro Voluntario') {
            row.classList.add('retiro');
        }
        row.innerHTML = `
            <td>${aprendiz.tipoDocumento}</td>
            <td>${aprendiz.numeroDocumento}</td>
            <td>${aprendiz.nombre}</td>
            <td>${aprendiz.primerApellido}</td>
            <td>${aprendiz.segundoApellido || ''}</td>
            <td>${aprendiz.estadoAprendiz}</td>
        `;
        tbody.appendChild(row);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const storedUser = localStorage.getItem('username');
    if (storedUser) {
        document.getElementById('loginSection').classList.add('d-none');
        document.getElementById('mainSection').classList.remove('d-none');
        document.getElementById('userDisplay').textContent = storedUser;
        populateFichas();
    }

    document.getElementById('btnLogin').addEventListener('click', login);
    document.getElementById('btnLogout').addEventListener('click', logout);
});