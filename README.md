# Observatório das Juventudes e do Novo Ensino Médio

Site institucional e educativo que apresenta a pesquisa de mestrado de Larissa Antunes da Costa, desenvolvida no Programa de Pós-Graduação em Educação da Universidade Estadual do Rio Grande do Sul (UERGS).

A pesquisa investiga as representações do jovem egresso presentes em documentos que orientam a implementação do Novo Ensino Médio, com foco no Referencial Curricular Gaúcho para o Ensino Médio e nos Cadernos Pedagógicos produzidos pela Secretaria da Educação do Rio Grande do Sul. A análise é orientada pelos Estudos Culturais e propõe reflexão sobre juventudes, currículo e escola pública.

## Conteúdos do site

- Apresentação da autora, da pesquisa, da orientação e da instituição.
- Consulta aos documentos oficiais que compõem o corpus da análise.
- Resultados organizados nas categorias protagonismo, autonomia, projeto de vida, empreendedorismo, responsabilidade e flexibilidade.
- Materiais pedagógicos para estudantes e formação continuada de professores.
- Galeria de 11 mapas mentais elaborados por estudantes, com filtros por orientação e visualização ampliada.
- Área para download da dissertação e de materiais complementares.

## Tecnologias

O projeto é um site estático construído com:

- HTML5
- CSS3 responsivo
- JavaScript puro

Não há dependências externas, gerenciador de pacotes ou etapa de compilação.

## Como executar

Abra o arquivo `index.html` no navegador. Para uma experiência mais próxima de um ambiente de produção, também é possível servi-lo por um servidor HTTP local, por exemplo:

```bash
python3 -m http.server 8000
```

Depois, acesse `http://localhost:8000`.
Site: https://larissacosta.page.gd/

## Estrutura do projeto

```text
.
├── index.html                 # Estrutura e conteúdo do site
├── css/
│   └── style.css              # Estilos, layout e responsividade
├── js/
│   └── main.js                # Interações, filtros, diálogos e galeria
├── assets/
│   ├── icons/                 # Ícones e ilustrações
│   └── img/                   # Imagens do site
└── conteudos/
    ├── mapa-mental/           # Mapas mentais dos estudantes
    └── pdf/                   # Materiais pedagógicos para download
```

## Autoria

**Larissa Antunes da Costa**  
Mestre em Educação pela UERGS e professora da Rede Estadual de Ensino do Rio Grande do Sul.
