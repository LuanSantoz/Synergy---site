// CONFIGURAÇÃO GERAL | Edite aqui os canais de contato e o catálogo.
// Use UTF-8 e mantenha as aspas. Este arquivo é público. Nunca insira senhas.
const config = {
  // Os três caminhos são relativos ao index.html e devem acompanhar a mesma edição.
  video: "media/video-4seal.mp4",           // Original Full HD
  poster: "media/video-4seal-poster.jpg",   // Quadro de abertura
  // Páginas internas. As duas fontes abaixo continuam no WordPress em produção.
  contato: "contact.html",
  empresa: "about.html",
  origemSobre: "https://synergyglobales.com/sobre-nos/",
  origemContato: "https://synergyglobales.com/contacto-new/",
  // Intervalo em milissegundos. O tempo de transição fica em paginas.css.
  intervalo: 3000,
  // Deixe vazio até aprovar o PDF em inglês. Exemplo de caminho: media/4seal-en.pdf
  pdf: "media/4seal-en.pdf",
  // Insira números de páginas após criar media/miniN.jpg e media/pagN.jpg.
  // Exemplo: [1, 2, 3, 4, 5, 6]. O PDF também precisa estar configurado.
  previas: [1, 2, 3, 4, 5, 6]
};

// PRODUTOS | A ordem abaixo define a classificação Featured.
// id = chave permanente na URL. modelo = sigla exibida no filtro.
// tipo, descricao e destaques = conteúdo público em inglês americano.
// fotos = caminhos relativos. A primeira é a capa, as demais entram na galeria.
// pagina = número físico da página no PDF inglês. Use null até a conferência.
// Para incluir um produto, duplique um objeto inteiro e separe por vírgula.
const produtos = [
  // 4-SEAL Model S
  {
    "id": "4seal-s",
    "modelo": "S",
    "tipo": "Tensioned sealing strap",
    "descricao": "The strap directs pressure to the leak site on a pipe, vessel, or tank.",
    "destaques": [
      "Load transfer plate",
      "Localized sealing"
    ],
    "fotos": [
      "media/s-0.webp",
      "media/s-1.webp",
      "media/s-2.webp"
    ],
    "pagina": 20
  },
  // 4-SEAL Model H
  {
    "id": "4seal-h",
    "modelo": "H",
    "tipo": "Split repair clamp",
    "descricao": "Two metal halves fit around the pipe to contain leaks in high-pressure, high-temperature service.",
    "destaques": [
      "Metal body",
      "Bolted closure"
    ],
    "fotos": [
      "media/h-0.webp",
      "media/h-1.webp",
      "media/h-2.webp"
    ],
    "pagina": 18
  },
  // 4-SEAL Model M
  {
    "id": "4seal-m",
    "modelo": "M",
    "tipo": "Ratchet strap",
    "descricao": "A flexible strap conforms to uneven surfaces. The ratchet lets the operator adjust tension.",
    "destaques": [
      "Adjustable tension",
      "Fits irregular shapes"
    ],
    "fotos": [
      "media/m-0.webp",
      "media/m-1.webp"
    ],
    "pagina": 16
  },
  // 4-SEAL Model T
  {
    "id": "4seal-t",
    "modelo": "T",
    "tipo": "Repair coupling",
    "descricao": "The sleeve seals damaged pipe sections and joins pipe ends while accommodating vibration and minor misalignment.",
    "destaques": [
      "Pipe connection",
      "Full-circumference seal"
    ],
    "fotos": [
      "media/t-0.webp",
      "media/t-1.webp"
    ],
    "pagina": 9
  },
  // 4-SEAL Model U
  {
    "id": "4seal-u",
    "modelo": "U",
    "tipo": "Saddle clamp",
    "descricao": "The saddle holds a seal over a localized leak in a low-pressure pipe.",
    "destaques": [
      "Multiple saddle designs",
      "Targeted sealing"
    ],
    "fotos": [
      "media/u-0.webp",
      "media/u-1.webp",
      "media/u-2.webp",
      "media/u-3.webp",
      "media/u-4.webp"
    ],
    "pagina": 8
  },
  // 4-SEAL Model TS
  {
    "id": "4seal-ts",
    "modelo": "TS",
    "tipo": "Repair clamp with threaded outlet",
    "descricao": "A metal band seals the damaged section of pipe and provides a threaded connection.",
    "destaques": [
      "Single-band design",
      "Threaded outlet"
    ],
    "fotos": [
      "media/ts-0.webp",
      "media/ts-1.webp"
    ],
    "pagina": 11
  },
  // 4-SEAL Model P
  {
    "id": "4seal-p",
    "modelo": "P",
    "tipo": "Stainless steel banding",
    "descricao": "Continuous stainless steel banding can be cut to length for repair assemblies on pipes of different diameters.",
    "destaques": [
      "Custom lengths",
      "Adjustable fasteners"
    ],
    "fotos": [
      "media/p-0.webp"
    ],
    "pagina": 7
  },
  // 4-SEAL Model I
  {
    "id": "4seal-i",
    "modelo": "I",
    "tipo": "Magnetic sealing mat",
    "descricao": "A flexible magnetic mat conforms to flat or curved carbon steel surfaces on tanks, reservoirs, and pipes.",
    "destaques": [
      "Magnetic attachment",
      "Flexible construction"
    ],
    "fotos": [
      "media/i-0.webp",
      "media/i-1.webp"
    ],
    "pagina": 12
  },
  // 4-SEAL Model IS
  {
    "id": "4seal-is",
    "modelo": "IS",
    "tipo": "Magnetic fixtures",
    "descricao": "Magnetic fixtures hold plates and seals against localized leaks on carbon steel surfaces.",
    "destaques": [
      "Localized pressure",
      "Magnetic attachment"
    ],
    "fotos": [
      "media/is-0.webp",
      "media/is-1.webp",
      "media/is-2.webp",
      "media/is-3.webp"
    ],
    "pagina": 13
  }
];
