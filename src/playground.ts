
/** Array Operations */
// 1. Head
const animals: string[] = ['bee', 'dog', 'cow'];
const numbers: number[] = [1, 2, 3, 4, 5, 6, 7];
const random = [true, "hey", 5, 87.5, [1, 8, "bye"]];

const head = <T>(list: T[]): T => {
    const [first] = list;
    return first;
}

console.log(head(numbers));

// 2. Tail
const tail = <T>(list: T[]): T[] => {
    const [_, ...listCopy] = list;
    return listCopy;
}

console.log(tail(animals));

// 3. Init
const init = <T>(list: T[]): T[] => {
    const listWithoutLast = list.slice(0, -1);
    return listWithoutLast;
}
console.log(init(numbers));


const last = <T>(list: T[]): T => {
    const lastItem = list.at(-1);
    return lastItem;
}
console.log(`Last Item...: ${last(animals)}`);

/** Concat */
const concat = <T, X>(a: T[], b: X[]): any[] => {
    const newArray = [...a, ...b];
    return newArray;
};
console.log(concat(animals, numbers));

const altConcat = <T extends any[]>(...arrays: T): Array<T[number][number]> => {
    return arrays.reduce((initial, actual) => [...initial, ...actual], []);
}

console.log(altConcat(animals, random, numbers));

/** Clone Merge */

// 1. Clone

const original = {
    name: "Evan",
    surname: "Smith",
    country: "USA",
};

const a = { name: "Maria", surname: "Ibañez", country: "SPA" };
const b = { name: "Luisa", age: 31, married: true };

function clone<S extends Object>(source: S) {
    const copy = { ...source };
    //   console.log(source === copy);
    return copy;
}

console.log(clone(original));


// 2. Merge
function merge<A extends object, B extends object>(source: A, target: B): A & B {
    return { ...source, ...target };
}

console.log(merge(a, b));

/** Read Books */

// Implementamos los tipos adecuados
type Book = {
    title: string;
    isRead: boolean;
};
const books: Book[] = [
    { title: "Harry Potter y la piedra filosofal", isRead: true },
    { title: "Canción de hielo y fuego", isRead: false },
    { title: "Devastación", isRead: true },
];

function isBookRead(books: Book[], titleToSearch: string): boolean {
    return books.some(book => book.title === titleToSearch && book.isRead);
}

console.log(isBookRead(books, "Devastación"));
console.log(isBookRead(books, "Canción de hielo y fuego"));
console.log(isBookRead(books, "La Naranja Mecánica"));

/** Slot Machine */
class SlotMachine {
    public coins: number;

    constructor() {
        this.coins = 0;
    }

    public generateRandomBoolean(): boolean {
        return Math.random() >= 0.5;
    }

    public play(): void {
        this.coins += 1;
        const attempt1 = this.generateRandomBoolean();
        const attempt2 = this.generateRandomBoolean();
        const attempt3 = this.generateRandomBoolean();

        console.log(`Resultados...: [${attempt1}, ${attempt2}, ${attempt3}]`);

        if (attempt1 && attempt2 && attempt3) {
            console.log(`Congratulations!!!. You won ${this.coins} coins!!`);
            this.coins = 0;
        } else {
            console.log("Good luck next time!!");
        }
    }
}

const machine1 = new SlotMachine();
machine1.play();
machine1.play();
machine1.play();