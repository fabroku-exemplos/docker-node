# Deploy com Dockerfile

Quando o repositório tem um `Dockerfile` na raiz, o [Fabroku](https://docs.fabroku.fabricadesoftware.ifc.edu.br) monta a imagem com ele, em vez de detectar a linguagem. Serve para qualquer stack.

| Arquivo | Para quê |
|---|---|
| `Dockerfile` | Monta a imagem. O `EXPOSE` diz a porta do app |
| `server.js` | Servidor Node sem dependências |

## No Fabroku

**Novo app** → este repositório, branch `main` → **Deploy App**. Não precisa de variável.

## Local

```bash
docker build -t docker-node . && docker run --rm -p 5000:5000 docker-node
```
