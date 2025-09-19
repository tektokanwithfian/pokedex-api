import type { CollectionFieldSchema } from 'typesense/lib/Typesense/Collection.js'

export const fields = [
  { name: 'id', type: 'string' },
  { name: 'name', type: 'string', sort: true },
  { name: 'pokedexNumber', type: 'int32', sort: true },

  { name: 'types', type: 'string[]', facet: true },
  { name: 'abilities', type: 'string[]', facet: true },

  { name: 'hp', type: 'int32', sort: true },
  { name: 'attack', type: 'int32', sort: true },
  { name: 'defense', type: 'int32', sort: true },
  { name: 'specialAttack', type: 'int32', sort: true },
  { name: 'specialDefense', type: 'int32', sort: true },
  { name: 'speed', type: 'int32', sort: true },

  { name: 'imageUrl', type: 'string', index: false, optional: true },
  {
    name: 'createdAt',
    type: 'auto',
  },
  {
    name: 'updatedAt',
    type: 'auto',
  },
] as CollectionFieldSchema[]