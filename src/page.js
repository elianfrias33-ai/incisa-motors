import './styles.css';
import { initAnalytics } from './analytics.js';
import { waLink } from './data.js';

document.querySelectorAll('[data-wa]').forEach((a) => (a.href = waLink()));
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
initAnalytics();
