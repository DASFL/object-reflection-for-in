import orderByProps from '../orderByProps';

test('sorts object properties by order and alphabetically', () => {
  const obj = {
    name: 'мечник',
    health: 10,
    level: 2,
    attack: 80,
    defence: 40,
  };

  const result = orderByProps(obj, ['name', 'level']);

  expect(result).toEqual([
    { key: 'name', value: 'мечник' },
    { key: 'level', value: 2 },
    { key: 'attack', value: 80 },
    { key: 'defence', value: 40 },
    { key: 'health', value: 10 },
  ]);
});

test('ignores missing keys from order array', () => {
  const obj = {
    health: 10,
    attack: 80,
  };

  const result = orderByProps(obj, ['name']);

  expect(result).toEqual([
    { key: 'attack', value: 80 },
    { key: 'health', value: 10 },
  ]);
});
