/**
 * Module Calculatrice
 * Fournit les opérations mathématiques de base
 */

/**
 * Additionne deux nombres
 * @param {number} a - Premier nombre
 * @param {number} b - Deuxième nombre
 * @returns {number} La somme
 */
function additionner(a, b) {
  return a + b;
}

/**
 * Soustrait deux nombres
 * @param {number} a - Premier nombre
 * @param {number} b - Deuxième nombre
 * @returns {number} La différence
 */
function soustraire(a, b) {
  return a - b;
}

/**
 * Multiplie deux nombres
 * @param {number} a - Premier nombre
 * @param {number} b - Deuxième nombre
 * @returns {number} Le produit
 */
function multiplier(a, b) {
  return a * b;
}

/**
 * Divise deux nombres
 * @param {number} a - Dividende
 * @param {number} b - Diviseur
 * @returns {number} Le quotient
 * @throws {Error} Si b est 0
 */
function diviser(a, b) {
  if (b === 0) {
    throw new Error('Division par zéro impossible !');
  }
  return a / b;
}

// Exporter les fonctions
module.exports = { additionner, soustraire, multiplier, diviser };