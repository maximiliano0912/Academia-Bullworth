const tipoCuenta = document.getElementById('tipoCuenta');
const escuelaContainer = document.getElementById('escuelaContainer');
const trabajosContainer = document.getElementById('trabajosContainer');

tipoCuenta.addEventListener('change', ()=>{

    if(tipoCuenta.value === 'alumno'){

        escuelaContainer.style.display = 'block';
        trabajosContainer.style.display = 'none';

    }else{

        escuelaContainer.style.display = 'none';
        trabajosContainer.style.display = 'block';

    }

});

function showRegister(){

    document.getElementById('registerBox').style.display='block';
    document.getElementById('loginBox').style.display='none';

}

function showLogin(){

    document.getElementById('registerBox').style.display='none';
    document.getElementById('loginBox').style.display='block';

}

// REGISTRO

const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', function(e){

    e.preventDefault();

    const file = document.getElementById('foto').files[0];

    const reader = new FileReader();

    reader.onload = function(){

        const user = {

            tipo: document.getElementById('tipoCuenta').value,

            nombre: document.getElementById('nombre').value,

            dni: document.getElementById('dni').value,

            password: document.getElementById('password').value,

            fechaNacimiento: document.getElementById('fechaNacimiento').value,

            pais: document.getElementById('pais').value,

            direccion: document.getElementById('direccion').value,

            escuela: document.getElementById('escuelaAnterior').value,

            trabajos: document.getElementById('trabajos').value,

            foto: reader.result

        };

        let users = JSON.parse(localStorage.getItem('bullworthUsers')) || [];

        users.push(user);

        localStorage.setItem('bullworthUsers', JSON.stringify(users));

        alert('Cuenta creada correctamente');

        registerForm.reset();

        showLogin();

    }

    if(file){

        reader.readAsDataURL(file);

    }else{

        alert('Seleccioná una imagen');

    }

});

// LOGIN

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(e){

    e.preventDefault();

    const nombre = document.getElementById('loginNombre').value;

    const dni = document.getElementById('loginDni').value;

    const password = document.getElementById('loginPassword').value;

    let users = JSON.parse(localStorage.getItem('bullworthUsers')) || [];

    const userFound = users.find(user =>

        user.nombre === nombre &&
        user.dni === dni &&
        user.password === password

    );

    if(userFound){

        localStorage.setItem('currentUser', JSON.stringify(userFound));

        alert('Bienvenido ' + userFound.nombre);

        window.location.href = 'index.html';

    }else{

        alert('Datos incorrectos');

    }

});


const currentUser = JSON.parse(
    localStorage.getItem('currentUser')
);

const userName =
document.querySelector('.logged-user-name');

const loginButton =
document.querySelector('.header-login-button');

const adminButton =
document.getElementById('adminButton');

if(currentUser){

    // MOSTRAR NOMBRE

    if(userName){

        userName.textContent =
        currentUser.nombre;

    }

    // BOTON LOGIN -> LOGOUT

    if(loginButton){

        loginButton.textContent =
        'Cerrar Sesión';

        loginButton.href = '#';

        loginButton.addEventListener('click', ()=>{

            localStorage.removeItem(
                'currentUser'
            );

            window.location.reload();

        });

    }

    // MOSTRAR PANEL ADMIN

    if(
        adminButton &&
        currentUser.tipo === 'directivo'
    ){

        adminButton.style.display =
        'block';

    }

}