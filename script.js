// ========== USUARIOS AUTORIZADOS ==========
const USERS = [
    { username: "1090467098", password: "0000", expiresAt: new Date("2027-09-15"), emails: [] },
    { username: "Carolina", password: "0044", expiresAt: new Date("2027-02-28"), emails: ["123caminos123+37838@gmail.com","123ca.m.i.n.os12.3@gmail.com","m.a.r.19.9.3hoy@gmail.com","mar1993hoy+SQDJ8O@gmail.com","mar1993hoy+rionegro673@gmail.com","mar1993hoy+C5KLVV@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Asistencia con la contraseña de Amazon","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "mar1993hoy+OCZTDE@gmail.com", password: "NAA783", expiresAt: new Date("2027-01-27"), emails: ["mar1993hoy+OCZTDE@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "mar1993hoy+pasaport@gmail.com", password: "fer-2023", expiresAt: new Date("2026-12-09"), emails: ["mar1993hoy+pasaport@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "vero", password: "7020", expiresAt: new Date("2027-03-07"), emails: ["mar1993hoy+NTXBOK@gmail.com","ma.r199.3ho.y@gmail.com","mar1993hoy+EQKBSC@gmail.com","m.a.r1.9.93.hoy@gmail.com","ma.r.19.93ho.y@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Asistencia con la contraseña de Amazon","Netflix: Your sign-in code","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "luz087278@gmail.com", password: "NAALKJ", expiresAt: new Date("2026-12-15"), emails: ["luz087278@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "mayra", password: "7700", expiresAt: new Date("2027-04-22"), emails: ["manizales476@gmail.com","ma.r19.93.hoy@gmail.com","reto53@hotmail.com"], disabledSubjects: ["Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Asistencia con la contraseña de Amazon","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "raul", password: "0653", expiresAt: new Date("2026-12-16"), emails: ["123caminos123+378381@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Netflix: Tu código de inicio de sesión","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Asistencia con la contraseña de Amazon","Netflix: Your sign-in code","Importante: Cómo actualizar tu Hogar con Netflix","Importante: Cómo cambiar tu hogar Netflix","Tu código de acceso temporal de Netflix","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "mar1993hoy+futban@gmail.com", password: "NAARCK", expiresAt: new Date("2027-01-27"), emails: ["mar1993hoy+futban@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Asistencia con la contraseña de Amazon","Netflix: Your sign-in code","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "mar.1.9.9.3.hoy@gmail.com", password: "NAAWDF", expiresAt: new Date("2027-03-26"), emails: ["mar.1.9.9.3.hoy@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Asistencia con la contraseña de Amazon","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "maria", password: "4384", expiresAt: new Date("2027-01-02"), emails: ["m.ar1993.hoy@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Asistencia con la contraseña de Amazon","Netflix: Your sign-in code","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] },
    { username: "Rojas", password: "0057", expiresAt: new Date("2026-12-27"), emails: ["1.2.3.cam.i.nos.1.2.3@gmail.com","mar1993hoy+647343@gmail.com"], disabledSubjects: ["amazon.com: Sign-in attempt","amazon.com: Intento de inicio de sesión","Amazon password assistance","Urgente: Tu código de un solo uso de HBO Max","Your one-time passcode for Disney+","Votre code d'accès à usage unique pour Disney+","Tu código de acceso único para Disney+","Asistencia con la contraseña de Amazon","Completa tu solicitud de cambio de contraseña","Completa tu solicitud de restablecimiento de contraseña"] }
];

const MAX_ATTEMPTS = 1000000;
const BLOCK_HOURS = 24;

// ========== LOGIN ==========
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("loginUser").value.trim();
    const password = document.getElementById("loginPass").value.trim();
    const message = document.getElementById("loginMessage");
    const user = USERS.find(u => u.username === username);
    const storageKey = `login_${username}`;
    const loginData = JSON.parse(localStorage.getItem(storageKey)) || {
        attempts: 0,
        blockedUntil: null
    };

    const now = new Date();

    // Si está bloqueado
    if (loginData.blockedUntil && now < new Date(loginData.blockedUntil)) {
        message.textContent = "Has escrito datos incorrectos muchas veces. Vuelve a intentarlo en 24 horas.";
        return;
    }

    // Validar usuario
    if (!user || user.password !== password) {
        loginData.attempts += 1;
        if (loginData.attempts >= MAX_ATTEMPTS) {
            loginData.blockedUntil = new Date(now.getTime() + BLOCK_HOURS * 60 * 60 * 1000).toISOString();
            message.textContent = "Has escrito datos incorrectos 3 veces. Vuelve a intentarlo en 24 horas.";
        } else {
            message.textContent = "Datos incorrectos. Vuelve a intentarlo.";
        }
        localStorage.setItem(storageKey, JSON.stringify(loginData));
        return;
    }

    // Validar expiración
    if (now > new Date(user.expiresAt)) {
        message.textContent = "Tu cuenta ha vencido, ponte en contacto con tu Streaming Gamaz para renovar tu cuenta.";
        return;
    }

    // Acceso autorizado
    localStorage.removeItem(storageKey);
    // Guardar el usuario logueado (para validar correos permitidos)
    localStorage.setItem("loggedUser", username);
    document.getElementById("loginContainer").style.display = "none";
    document.querySelector(".container").style.display = "block";
});

document.getElementById("emailForm").addEventListener("submit", async function(event) {
    event.preventDefault();
    
    var email = document.getElementById("email").value;

    // ====== VALIDACIÓN DE CORREOS POR USUARIO ======
    // Si el usuario tiene emails definidos, solo puede consultar esos.
    // Si emails está vacío, se permite cualquier correo.
    const loggedUser = localStorage.getItem("loggedUser");
    if (loggedUser) {
        const u = USERS.find(x => x.username === loggedUser);
        const allowed = Array.isArray(u?.emails) ? u.emails : [];
        const normalizedEmail = String(email || "").trim().toLowerCase();
        const allowedNormalized = allowed.map(a => String(a).trim().toLowerCase()).filter(Boolean);
        if (allowedNormalized.length > 0 && !allowedNormalized.includes(normalizedEmail)) {
            alert("Parece que este correo no esta habilitado para busqueda de códigos, consulta con Streaming Gamaz acerca de este correo que deseas obtener códigos");
            return;
        }
    }
    // ===============================================

    // Crear el mensaje de espera
    const loadingMessage = document.createElement("div");
    loadingMessage.textContent = "Espere unos segundos por favor. Consulta en proceso.";
    loadingMessage.style.position = "fixed";
    loadingMessage.style.top = "50%";
    loadingMessage.style.left = "50%";
    loadingMessage.style.transform = "translate(-50%, -50%)";
    loadingMessage.style.padding = "10px 20px";
    loadingMessage.style.backgroundColor = "#000000";
    loadingMessage.style.border = "1px solid #ccc";
    loadingMessage.style.borderRadius = "5px";
    loadingMessage.style.fontSize = "16px";
    loadingMessage.style.zIndex = "1000";
    loadingMessage.style.display = "block";
    
    // Añadir el mensaje al body
    document.body.appendChild(loadingMessage);

    try {
        const response = await fetch("/api/getLastEmail", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });

        const data = await response.json();
        
        // Ocultar el mensaje de espera
        loadingMessage.style.display = "none";

        // Si encontramos un enlace de Disney+
        if (data.alert) {
            // Mostrar el cuerpo del mensaje de Disney+ en el modal
            document.getElementById("messageBody").innerHTML = data.body; // Insertar el HTML del cuerpo
            document.getElementById("messageModal").style.display = 'block'; // Mostrar el modal
        } 
        // Si encontramos un enlace de Netflix
        else if (data.link) {
            window.location.href = data.link; // Redirige automáticamente
        } 
        // Si no se encuentra nada
        else {
            alert(data.error || data.message || "No se ha encontrado ningun código para tu cuenta, vuelve a intentarlo nuevamente.");
        }
    } catch (error) {
        // Ocultar el mensaje de espera en caso de error
        loadingMessage.style.display = "none";
        
        alert("Ocurrió un error al procesar la solicitud. Por favor, inténtalo de nuevo.");
    }
});

// Función para cerrar el modal
document.getElementById("closeModal").addEventListener("click", function() {
    document.getElementById("messageModal").style.display = 'none'; // Ocultar el modal
});
