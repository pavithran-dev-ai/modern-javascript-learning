//maintain unique keys use the map object
let object = {};
let movies = new Map();
movies.set('The Shawshank Redemption', { year: 1994, director: 'Frank Darabont' });
movies.set('The Godfather', { year: 1972, director: 'Francis Ford Coppola' });
movies.set('The Dark Knight', { year: 2008, director: 'Christopher Nolan' });
movies.set(object, { year: 2020, director: 'Christopher Nolan' })//object as key
console.log(movies);
//access map values
let movie = movies.get('The Godfather');
console.log(movie); // { year: 1972, director: 'Francis Ford Coppola' }
//map methods
console.log(movies.has('The Dark Knight')); // true
console.log(movies.size); // 4
console.log(movies.delete('The Shawshank Redemption')); // true
console.log(movies.keys()); // MapIterator { 'The Godfather', 'The Dark Knight', {} }
console.log(movies.values()); // MapIterator { { year: 1972, director: 'Francis Ford Coppola' }, { year: 2008, director: 'Christopher Nolan' }, { year: 2020, director: 'Christopher Nolan' } }