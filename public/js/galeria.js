const div =  document.getElementById('div_galeria') ;
async function chamarImg(rota = '/api/galeria') {
    try {
        const resp = await fetch(rota);
        const resultado = await resp.json();
        if (!resp.ok) {
            throw new Error(resultado.erro);
        }
        div.innerHTML = '';
        for (let i = 0; i < resultado.length; i++) {
            div.innerHTML += `
                    <div class="foto">
                        <img src="${resultado[i].url} " alt=" ${resultado[i].categoria}">
                    </div>
            `;
        }
    } catch (erro) {
        alert(erro.message);
    }
}
chamarImg();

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
 