// ============================================================
//  OLIX UNBOX — CONTEÚDO DA PÁGINA
//  Edite só este arquivo. O layout (index.html) monta tudo sozinho.
// ============================================================

window.OLIX = {
  perfil: {
    nome: "Olix Unbox",
    usuario: "@olixunbox",
    foto: "img/logo.jpg",
    bio: "", // ex.: "Unboxing e reviews de tech". Deixe "" pra não mostrar.
    email: "", // ex.: "contato@olixunbox.com". Deixe "" pra não mostrar.
  },

  // Ícones redondos embaixo do nome. Tipos: instagram, tiktok, youtube, x, twitch
  // (qualquer outro tipo ganha um ícone de link). Apague a linha da rede que você não usa.
  redes: [
    { tipo: "instagram", url: "https://instagram.com/olixunbox" },
    { tipo: "tiktok", url: "https://www.tiktok.com/@oli_indica" },
    { tipo: "youtube", url: "https://youtube.com/@olixunbox" },
  ],

  // Banners grandes de canal de promoções. Tipos: whatsapp, telegram, discord
  // Tire o // da frente quando tiver o link.
  canais: [
    // { tipo: "whatsapp", url: "https://whatsapp.com/channel/SEU-CANAL" },
    // { tipo: "telegram", url: "https://t.me/SEU-CANAL" },
  ],

  // Quantos produtos aparecem em "Mais recentes" (os primeiros da lista abaixo).
  recentes: 4,

  // Categorias (só aparecem as que tiverem pelo menos 1 produto).
  categorias: [
    { id: "iem", nome: "Fones in-ear (IEM)", emoji: "🎧" },
    { id: "headsets", nome: "Headsets", emoji: "🎙️" },
    { id: "mouses", nome: "Mouses", emoji: "🖱️" },
    { id: "teclados", nome: "Teclados", emoji: "⌨️" },
    { id: "mousepads", nome: "Mousepads", emoji: "🟩" },
    { id: "microfones", nome: "Microfones", emoji: "🎤" },
    { id: "controles", nome: "Controles", emoji: "🎮" },
    { id: "cadeiras", nome: "Cadeiras", emoji: "🪑" },
    { id: "outros", nome: "Outros", emoji: "📦" },
  ],

  // PRODUTOS — o mais novo vai no TOPO da lista.
  // lojas: shopee, aliexpress, amazon, mercadolivre, kabum, terabyte, pichau
  // cupom: deixe "" se não tiver.
  produtos: [
    {
      nome: "Controle Bettdow Hall Effect",
      categoria: "controles",
      imagem: "img/bettdow-hall-effect.jpg",
      cupom: "",
      lojas: [
        { loja: "shopee", url: "https://s.shopee.com.br/20xWWuI9tQ" },
      ],
    },
    {
      nome: "MonsGeek FUN60 Pro",
      categoria: "teclados",
      imagem: "img/monsgeek-fun60-pro.jpg",
      cupom: "",
      lojas: [
        { loja: "aliexpress", url: "https://s.click.aliexpress.com/e/_c32fP1Sv" },
      ],
    },
    {
      nome: "KZ EDX Pro",
      categoria: "iem",
      imagem: "img/kz-edx-pro.jpg",
      cupom: "",
      lojas: [
        { loja: "shopee", url: "https://s.shopee.com.br/4Veqg8O2WM" },
        { loja: "aliexpress", url: "https://s.click.aliexpress.com/e/_c3YLoaE9" },
      ],
    },
  ],
};
