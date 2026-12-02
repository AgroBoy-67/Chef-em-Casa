
const ButtonSair = document.getElementById("logoutButtonSairAdmin");
ButtonSair.addEventListener("click", async () => {
    try {
        await fetch("/api/logout",{
            method: "POST"
        })
    } finally {
        location.href = "index.html"
    }
});

app.get("/api/galeria", async (req, res) => {
    try {

    } catch (erro) {
        res.status(500).json({ erro: "Erro interno do servidor." });
    }
})
 