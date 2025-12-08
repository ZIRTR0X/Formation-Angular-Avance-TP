import { Movie } from "./models/movie.model";

export const MOVIES_MOCK: Movie[] = [
  {
    id: 1,
    title: 'Titanic',
    description: 'A love story set on the ill-fated Titanic.',
    releaseDate: new Date('1997-12-19'),
    mainActors: ['Leonardo DiCaprio', 'Kate Winslet', 'Billy Zane', 'Gloria Stuart'],
    rottenTomatoesScore: 87,
    director: 'James Cameron',
    producer: 'James Cameron'
  },
  {
    id: 2,
    title: 'The Matrix',
    description: 'A hacker discovers the true nature of reality.',
    releaseDate: new Date('1999-03-31'),
    mainActors: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss', 'Hugo Weaving'],
    rottenTomatoesScore: 83,
    director: 'The Wachowskis',
    producer: 'Joel Silver'
  },
  {
    id: 3,
    title: 'Inception',
    description: 'A thief who steals corporate secrets through dream-sharing technology.',
    releaseDate: new Date('2010-07-16'),
    mainActors: ['Leonardo DiCaprio', 'Marion Cotillard', 'Tom Hardy', 'Ellen Page'],
    rottenTomatoesScore: 87,
    director: 'Christopher Nolan',
    producer: 'Emma Thomas'
  },
  {
    id: 4,
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control to his reluctant son.',
    releaseDate: new Date('1972-03-24'),
    mainActors: ['Marlon Brando', 'Al Pacino', 'James Caan', 'Robert Duvall'],
    rottenTomatoesScore: 97,
    director: 'Francis Ford Coppola',
    producer: 'Albert S. Ruddy'
  },
  {
    id: 5,
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham.',
    releaseDate: new Date('2008-07-18'),
    mainActors: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Michael Caine'],
    rottenTomatoesScore: 94,
    director: 'Christopher Nolan',
    producer: 'Emma Thomas'
  },
  {
    id: 6,
    title: 'Pulp Fiction',
    description: "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    releaseDate: new Date('1994-10-14'),
    mainActors: ['John Travolta', 'Samuel L. Jackson', 'Uma Thurman', 'Bruce Willis'],
    rottenTomatoesScore: 92,
    director: 'Quentin Tarantino',
    producer: 'Lawrence Bender'
  },
  {
    id: 7,
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold through the perspective of an Alabama man.',
    releaseDate: new Date('1994-07-06'),
    mainActors: ['Tom Hanks', 'Robin Wright', 'Gary Sinise', 'Sally Field'],
    rottenTomatoesScore: 71,
    director: 'Robert Zemeckis',
    producer: 'Wendy Finerman'
  },
  {
    id: 8,
    title: 'Fight Club',
    description: 'An insomniac office worker and a soap maker form an underground fight club.',
    releaseDate: new Date('1999-10-15'),
    mainActors: ['Brad Pitt', 'Edward Norton', 'Helena Bonham Carter', 'Meat Loaf'],
    rottenTomatoesScore: 79,
    director: 'David Fincher',
    producer: 'Art Linson'
  },
  {
    id: 9,
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption.',
    releaseDate: new Date('1994-09-23'),
    mainActors: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton', 'James Whitmore'],
    rottenTomatoesScore: 91,
    director: 'Frank Darabont',
    producer: 'Niki Marvin'
  },
  {
    id: 10,
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    description: 'A meek Hobbit sets out on a journey to destroy a powerful ring.',
    releaseDate: new Date('2001-12-19'),
    mainActors: ['Elijah Wood', 'Ian McKellen', 'Orlando Bloom', 'Sean Bean'],
    rottenTomatoesScore: 91,
    director: 'Peter Jackson',
    producer: 'Peter Jackson'
  },
  {
    id: 11,
    title: 'Star Wars: Episode IV – A New Hope',
    description: 'A farm boy joins forces with a princess, a rogue pilot, and two droids to save the galaxy.',
    releaseDate: new Date('1977-05-25'),
    mainActors: ['Mark Hamill', 'Harrison Ford', 'Carrie Fisher', 'Peter Cushing'],
    rottenTomatoesScore: 93,
    director: 'George Lucas',
    producer: 'Gary Kurtz'
  },
  {
    id: 12,
    title: 'The Silence of the Lambs',
    description: 'A young FBI cadet must confide in an incarcerated and manipulative killer to catch another serial killer.',
    releaseDate: new Date('1991-02-14'),
    mainActors: ['Jodie Foster', 'Anthony Hopkins', 'Scott Glenn', 'Ted Levine'],
    rottenTomatoesScore: 95,
    director: 'Jonathan Demme',
    producer: 'Edward Saxon'
  },
  {
    id: 13,
    title: 'Schindler\'s List',
    description: 'In German-occupied Poland, a businessman becomes an unlikely humanitarian, saving Jews during the Holocaust.',
    releaseDate: new Date('1993-12-15'),
    mainActors: ['Liam Neeson', 'Ben Kingsley', 'Ralph Fiennes', 'Caroline Goodall'],
    rottenTomatoesScore: 97,
    director: 'Steven Spielberg',
    producer: 'Steven Spielberg'
  },
  {
    id: 14,
    title: 'Gladiator',
    description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.',
    releaseDate: new Date('2000-05-05'),
    mainActors: ['Russell Crowe', 'Joaquin Phoenix', 'Connie Nielsen', 'Oliver Reed'],
    rottenTomatoesScore: 77,
    director: 'Ridley Scott',
    producer: 'Douglas Wick'
  },
  {
    id: 15,
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    releaseDate: new Date('2014-11-07'),
    mainActors: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
    rottenTomatoesScore: 72,
    director: 'Christopher Nolan',
    producer: 'Emma Thomas'
  },
];