import Handlebars from 'handlebars';
import { products } from './data.js';
import rawTemplate from './products.hbs?raw';

const productsTemplate = Handlebars.compile(rawTemplate);
const container = document.querySelector('#app');

container.innerHTML = productsTemplate(products);