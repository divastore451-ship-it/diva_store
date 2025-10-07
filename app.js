const produtosContainer = document.getElementById('lista-produtos');
const whatsappButton = document.getElementById('whatsapp');

fetch('products.json')
  .then(res => res.json())
  .then(produtos => {
    produtos.forEach(produto => {
      const item = document.createElement('div');
      item.classList.add('produto');
      item.innerHTML = `
        <h3>${produto.name}</h3>
        <p>Categoria: ${produto.category}</p>
        <p>Tamanhos: ${produto.sizes.join(', ')}</p>
      `;
      produtosContainer.appendChild(item);
    });
  });

// botão de WhatsApp
const numero = '+553191646010';
whatsappButton.href = `https://wa.me/${numero}?text=Olá,%20quero%20fazer%20um%20pedido%20na%20Diva_store!`;