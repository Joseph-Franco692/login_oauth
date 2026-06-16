window.onload = function () {
    inicializarBotonGoogle();
};

function inicializarBotonGoogle() {
    // NOTA: Reemplaza este string por tu Client ID real cuando lo obtengas de la consola de Google Cloud
    const CLIENT_ID_GOOGLE = "972842219867-4t1bv2l523jevau1uqjrforlfoj51hbg.apps.googleusercontent.com";

    google.accounts.id.initialize({
        client_id: CLIENT_ID_GOOGLE,
        callback: handleCredentialResponse
    });

    google.accounts.id.renderButton(
        document.getElementById("buttonDiv"),
        { theme: "outline", size: "large", width: "100%" }
    );
}

async function handleCredentialResponse(response) {
    try {
        const res = await fetch("/api/auth/google", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ credential: response.credential })
        });

        const data = await res.json();

        if (data.success) {
            window.location.href = "/dashboard";
        } else {
            const errDiv = document.getElementById("error-message");
            errDiv.innerText = data.message || "Error al autenticar.";
            errDiv.style.display = "block";
        }
    } catch (error) {
        console.error("Error de red:", error);
    }
}