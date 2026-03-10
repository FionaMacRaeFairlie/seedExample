import Datastore from 'nedb-promises';

export const db = Datastore.create({
  filename: './db/items.db',
  autoload: true
});