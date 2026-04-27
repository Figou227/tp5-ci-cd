// Importer les fonctions à tester
const { additionner, soustraire, multiplier, diviser } = require('../src/calculatrice');

/**
 * describe() groupe les tests liés
 * test() définit un test unique
 * expect() vérifie le résultat
 */
describe('Calculatrice - Tests de base', () => {
  // Tests d'addition
  test('Additionner 2 + 3 doit valoir 5', () => {
    expect(additionner(2, 3)).toBe(5);
  });

  test('Additionner nombres négatifs : -1 + -2 = -3', () => {
    expect(additionner(-1, -2)).toBe(-3);
  });

  // Tests de soustraction
  test('Soustraire 10 - 4 doit valoir 6', () => {
    expect(soustraire(10, 4)).toBe(6);
  });

  test('Soustraire avec résultat négatif : 3 - 8 = -5', () => {
    expect(soustraire(3, 8)).toBe(-5);
  });

  // Tests de multiplication
  test('Multiplier 3 * 4 doit valoir 12', () => {
    expect(multiplier(3, 4)).toBe(12);
  });

  test('Multiplier par 0 doit valoir 0', () => {
    expect(multiplier(5, 0)).toBe(0);
  });

  // Tests de division
  test('Diviser 10 / 2 doit valoir 5', () => {
    expect(diviser(10, 2)).toBe(5);
  });

  test('Diviser par zéro doit lever une erreur', () => {
    // toThrow() vérifie qu'une erreur est levée
    expect(() => diviser(5, 0)).toThrow('Division par zéro impossible !');
  });

  test('Diviser avec décimales : 7 / 2 = 3.5', () => {
    expect(diviser(7, 2)).toBe(3.5);
  });
});

// Test supplémentaire : cas limites
describe('Calculatrice - Cas limites', () => {
  test('Ajouter 0 : 5 + 0 = 5', () => {
    expect(additionner(5, 0)).toBe(5);
  });

  test('Multiplier nombres grands', () => {
    expect(multiplier(1000, 2000)).toBe(2000000);
  });
});