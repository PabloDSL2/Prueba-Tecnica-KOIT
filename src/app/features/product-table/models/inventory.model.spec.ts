import { buildInventory } from './inventory.model';

describe('buildInventory', () => {
  it('clasifica el stock y calcula los totales', () => {
    const { rows, summary } = buildInventory([
      { id: 1, name: 'A', category: 'Granos', price: 10, stock: 0 },
      { id: 2, name: 'B', category: 'Granos', price: 20, stock: 5 },
      { id: 3, name: 'C', category: 'Granos', price: 5, stock: 6 },
    ]);

    expect(rows.map((r) => r.status)).toEqual(['agotado', 'bajo', 'disponible']);
    expect(summary.map((s) => s.value)).toEqual([3, 11, 130]);
  });
});
