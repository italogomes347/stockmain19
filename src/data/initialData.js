export const STARTER_PRODUCTS = [
  { id: 'INF-001', name: 'Notebook Lenovo IdeaPad 3', category: 'Informática', quantity: 12, minimum: 3, price: 2899.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'INF-002', name: 'Notebook Dell Inspiron 15', category: 'Informática', quantity: 8, minimum: 2, price: 3499, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'INF-003', name: 'Monitor LG 24 polegadas', category: 'Informática', quantity: 15, minimum: 4, price: 899.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'INF-004', name: 'Monitor Samsung 27 polegadas', category: 'Informática', quantity: 9, minimum: 2, price: 1299.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'INF-005', name: 'Desktop Intel Core i5', category: 'Informática', quantity: 6, minimum: 2, price: 3199, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'INF-006', name: 'Mini PC Ryzen 5', category: 'Informática', quantity: 7, minimum: 2, price: 2799, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'INF-007', name: 'Impressora Epson EcoTank', category: 'Informática', quantity: 10, minimum: 3, price: 1099, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'INF-008', name: 'Roteador TP-Link Dual Band', category: 'Informática', quantity: 18, minimum: 5, price: 249.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'PER-001', name: 'Mouse Logitech M170', category: 'Periféricos', quantity: 30, minimum: 8, price: 79.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'PER-002', name: 'Teclado Logitech K120', category: 'Periféricos', quantity: 25, minimum: 7, price: 89.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'PER-003', name: 'Headset HyperX Cloud Stinger', category: 'Periféricos', quantity: 14, minimum: 4, price: 249.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'PER-004', name: 'Webcam Full HD Logitech', category: 'Periféricos', quantity: 11, minimum: 3, price: 219.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'PER-005', name: 'Mouse Gamer Redragon', category: 'Periféricos', quantity: 20, minimum: 5, price: 139.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'PER-006', name: 'Teclado Mecânico Redragon', category: 'Periféricos', quantity: 12, minimum: 3, price: 289.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'PER-007', name: 'Microfone USB Fifine', category: 'Periféricos', quantity: 8, minimum: 2, price: 299.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'PER-008', name: 'Mousepad Gamer Grande', category: 'Periféricos', quantity: 35, minimum: 10, price: 59.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'COM-001', name: 'Processador AMD Ryzen 5', category: 'Componentes', quantity: 9, minimum: 2, price: 999.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'COM-002', name: 'Processador Intel Core i5', category: 'Componentes', quantity: 7, minimum: 2, price: 1199.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'COM-003', name: 'Placa-mãe B550M', category: 'Componentes', quantity: 8, minimum: 2, price: 749.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'COM-004', name: 'Memória RAM 16 GB DDR4', category: 'Componentes', quantity: 22, minimum: 6, price: 269.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'COM-005', name: 'SSD NVMe 1 TB', category: 'Componentes', quantity: 16, minimum: 4, price: 399.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'COM-006', name: 'HD 2 TB', category: 'Componentes', quantity: 10, minimum: 3, price: 389.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'COM-007', name: 'Placa de vídeo RTX 4060', category: 'Componentes', quantity: 5, minimum: 2, price: 2199.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'COM-008', name: 'Fonte 650 W 80 Plus', category: 'Componentes', quantity: 13, minimum: 4, price: 429.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ACE-001', name: 'Cabo HDMI 2 metros', category: 'Acessórios', quantity: 40, minimum: 10, price: 29.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ACE-002', name: 'Cabo USB-C reforçado', category: 'Acessórios', quantity: 32, minimum: 8, price: 39.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ACE-003', name: 'Suporte articulado para monitor', category: 'Acessórios', quantity: 14, minimum: 4, price: 159.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ACE-004', name: 'Base para notebook', category: 'Acessórios', quantity: 18, minimum: 5, price: 89.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ACE-005', name: 'Hub USB 4 portas', category: 'Acessórios', quantity: 21, minimum: 6, price: 69.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ACE-006', name: 'Filtro de linha 6 tomadas', category: 'Acessórios', quantity: 26, minimum: 7, price: 49.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ACE-007', name: 'Adaptador Bluetooth USB', category: 'Acessórios', quantity: 17, minimum: 5, price: 44.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ACE-008', name: 'Mochila para notebook', category: 'Acessórios', quantity: 12, minimum: 3, price: 139.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ELE-001', name: 'Smartphone Samsung Galaxy A', category: 'Eletrônicos', quantity: 10, minimum: 3, price: 1499.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ELE-002', name: 'Tablet Samsung Galaxy Tab', category: 'Eletrônicos', quantity: 6, minimum: 2, price: 1899.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ELE-003', name: 'Smartwatch Bluetooth', category: 'Eletrônicos', quantity: 14, minimum: 4, price: 299.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ELE-004', name: 'Caixa de som Bluetooth', category: 'Eletrônicos', quantity: 19, minimum: 5, price: 179.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ELE-005', name: 'Fone Bluetooth TWS', category: 'Eletrônicos', quantity: 28, minimum: 8, price: 119.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ELE-006', name: 'Carregador USB-C 25 W', category: 'Eletrônicos', quantity: 24, minimum: 6, price: 89.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ELE-007', name: 'Power bank 10000 mAh', category: 'Eletrônicos', quantity: 15, minimum: 4, price: 129.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' },
  { id: 'ELE-008', name: 'Câmera IP Wi-Fi', category: 'Eletrônicos', quantity: 9, minimum: 3, price: 229.9, status: quantity <= minimum ? 'Estoque baixo' : 'Disponível' }
];

export function getCategoryData(products) {
  const categories = [...new Set(products.map((product) => String(product.category || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  return categories.map((name) => {
    const count = products.filter((product) => product.category === name).length;
    const share = products.length ? `${Math.round((count / products.length) * 100)}%` : '0%';
    return { name, count, share };
  });
}
