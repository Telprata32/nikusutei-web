import takoyaki from '../images/Specials/Takoyaki.jpg';
import agedashi from '../images/Specials/Agedashi.jpeg';
import wagyu from '../images/Specials/Wagyu.jpeg';

export const figmaImage = (name) => `${process.env.PUBLIC_URL}/images/${name}.png`;

export const categories = ['All Dishes', 'Rice Bowl', 'Noodles and Pastas', 'Sushi', 'Appetizers', 'Ala Carte'];
export const diets = ['All', 'Spicy', 'Vegetarian', 'Contains Seafood'];

const dish = (name, price, image, category, tags = [], note = '', soldOut = false) =>
  ({ name, price, image, category, tags, note, soldOut });

export const dishes = [
  dish('Teriyaki Chicken Don', 22.9, figmaImage('teriyaki'), 'Rice Bowl'),
  dish('Takoyaki (6 pcs)', 14.9, takoyaki, 'Appetizers', ['Contains Seafood'], 'Bonito flakes & savory glaze'),
  dish('Agedashi Tofu', 12.9, agedashi, 'Appetizers', ['Vegetarian'], 'Grated daikon & dashi'),
  dish("Chef's Nigiri Platter", 42, figmaImage('nigiri'), 'Sushi', ['Contains Seafood'], '10-piece selection'),
  dish('Aburi Salmon & Curry Udon', 34.5, figmaImage('udon'), 'Noodles and Pastas', ['Spicy', 'Contains Seafood'], 'House signature pairing'),
  dish('Wagyu Beef Teppanyaki', 68, wagyu, 'Ala Carte', [], '', true),
  dish('Spicy Salmon Maki (8 pcs)', 24.9, figmaImage('maki'), 'Sushi', ['Spicy', 'Contains Seafood']),
  dish('Beef Yakiniku Don', 28.9, figmaImage('teriyaki'), 'Rice Bowl'),
];
