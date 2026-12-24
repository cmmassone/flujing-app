/* =====================================================
   FlujIng
   script.js
===================================================== */

/*=========================
    CONFIGURACIÓN
=========================*/

const APP = {

    nombre: "FlujIng",

    version: "1.2.2",

    apk: "https://github.com/cmmassone/flujing-app/releases/download/v1.2.2/FlujIng_V122.apk",

    windows: "https://github.com/cmmassone/flujing-app/releases/download/v1.2.2/FlujIng_Windows_Setup_V122.exe",

    androidMinimo: "Android 8.0",

    videos: {

        instalacion: "https://youtu.be/Gu5RqQg01Dc",

        conexion: "https://youtu.be/Y0E3U7Y6C8Q",

        estudio: "https://youtu.be/qUWT5K35UbQ"

    }

};


/*=========================
    CARGAR DATOS
=========================*/

document.addEventListener("DOMContentLoaded", () => {

    // Versión
    const version = document.getElementById("version");

    if (version) {
        version.textContent = APP.version;
    }

    // Versión dentro del botón
    const btnVersion = document.getElementById("btnVersion");

    if (btnVersion) {
        btnVersion.textContent = APP.version;
    }

    // Descargas Android y Windows
    const apk = document.getElementById("apk");

    if (apk) {
        apk.href = APP.apk;
    }

    const windows = document.getElementById("windows");

    if (windows) {
        windows.href = APP.windows;
    }

    const windowsVersion = document.getElementById("windowsVersion");

    if (windowsVersion) {
        windowsVersion.textContent = APP.version;
    }

    // Videos
    const botones = document.querySelectorAll(".card-btn");

    if (botones.length >= 4) {
        botones[0].href = APP.videos.instalacion;
        botones[1].href = APP.videos.conexion;
        botones[2].href = APP.videos.estudio;
    }

});


/*=========================
    DESCARGAS MULTIPLATAFORMA
=========================*/

// Los enlaces permiten descargar el APK en Android y el instalador EXE en Windows.


/*=========================
    EFECTO APARICIÓN
=========================*/

const elementos = document.querySelectorAll(".feature,.card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {
    threshold: .15
});

elementos.forEach(el => {

    observer.observe(el);

});


/*=========================
    FOOTER
=========================*/

const año = new Date().getFullYear();

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML = `Ingeniero Electrónico<br>© ${año} FlujIng`;

}

console.log(

    `%cFlujIng v${APP.version}`,

    "color:#2F6FB4;font-size:18px;font-weight:bold;"

);

console.log(

    "Desarrollado por Ing. Carlos Maximiliano Massone"

);
