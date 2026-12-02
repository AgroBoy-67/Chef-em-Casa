

const adicionarImagem = document.getElementById('adicionarImg');
adicionarImagem.addEventListener('submit', async(e)=>{
    e.preventDefault();

    const img = document.getElementById('img').files[0];
    const dados = new FormData();
    dados.append('arquivoImg', img);
    try{
        const resp = await fetch('/api/admin/adicionarImg/', {
            method: 'POST',
            body: dados
        })
        const resultado = await resp.json();
        if(!resp.ok){
            throw new Error('erro')
        }
        alert(resultado.mensagem)
    }
    catch(erro){
        alert('erro ao acessar a rota, catch')
    }
})
