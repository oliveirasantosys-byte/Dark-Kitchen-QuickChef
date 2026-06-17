import { Produto } from '../models/cliente.models';

export const PRODUTOS: Produto[] = [
  { id: 1,  nome: 'Classic Burger',    preco: 28.90, categoria: 'Burgers', descricao: 'Hambúrguer artesanal 180g, queijo cheddar, alface, tomate e molho especial',  imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
  { id: 2,  nome: 'Pepperoni Pizza',   preco: 45.90, categoria: 'Burgers', descricao: 'Pizza de pepperoni com molho de tomate artesanal e mussarela',                 imagem: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80' },
  { id: 3,  nome: 'Fresh Sushi Set',   preco: 52.90, categoria: 'Sushi',   descricao: 'Combinado com 20 peças: hot rolls, hossomaki e nigiris variados',              imagem: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80' },
  { id: 4,  nome: 'Chocolate Cake',    preco: 18.90, categoria: 'Dessert', descricao: 'Bolo de chocolate belga com ganache e morango fresco',                         imagem: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80' },
  { id: 5,  nome: 'Smash Burger',      preco: 32.90, categoria: 'Burgers', descricao: 'Dois smash patties 90g, queijo americano duplo e pickles crocantes',           imagem: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=400&q=80' },
  { id: 6,  nome: 'Lemonade Especial', preco: 12.90, categoria: 'Drinks',  descricao: 'Limonada suíça com leite condensado e hortelã',                                imagem: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80' },
  { id: 7,  nome: 'Milk Shake',        preco: 19.90, categoria: 'Drinks',  descricao: 'Milk shake cremoso sabores: baunilha, chocolate ou morango',                   imagem: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&q=80' },
  { id: 8,  nome: 'Cheesecake',        preco: 16.90, categoria: 'Dessert', descricao: 'Cheesecake de frutas vermelhas com base de biscoito amanteigado',              imagem: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80' },
];