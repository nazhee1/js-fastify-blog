import root from './root.js';
import articles from './articles.js';

const controllers = [
  root,
  articles,
];

export default (app) => controllers.forEach((controller) => controller(app));
