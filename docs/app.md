# Podcast Menager

### Descrição
Um app ao estilo netfliz, onde possa centralizar diferentes episódios podcasts, separados por categorias.

### Dominio
Podcasts feitos em vídeos

### Features
    - Listar os epsódios podcasts em sessões de categorias
        -[saúde, filmes, mentalidade, humor]
    - Filtrar episódios por nome de podcast

## Como
### Feature
    Listar os epsódios podcasts em sessões de categorias

### Como vou implementar:
Vou retornar em uma api rest (json):
Usando o GET

    - O nome do podcast
    - O nome do epsódio
    - A imagem de capa
    - O link
    - A Categoria


    ```js
    [
        {
            podcastName: "flow",
            epsosio: "ILHA DAS LENDAS - BRUCE E MYLON [+ SCHAEPPI] - Flow #481",
            videoId: "KOp-K6Te8H8",
            cover: "https://i.ytimg.com/vi/KOp-K6Te8H8/maxresdefault.jpg",
            link: "https://www.youtube.com/watch?v=KOp-K6Te8H8"
            categories: ["humor"]
        },
        {
            podcastName: "flow",
            epsosio: "ILHA DAS LENDAS - BRUCE E MYLON [+ SCHAEPPI] - Flow #481",
            videoId: "KOp-K6Te8H8",
            cover: "https://i.ytimg.com/vi/KOp-K6Te8H8/maxresdefault.jpg",
            link: "https://www.youtube.com/watch?v=KOp-K6Te8H8"
            categories: ["humor"]
        },
    ]
    ```