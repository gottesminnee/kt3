const { Book, EBook } = require('./script');

const test = require('node:test');
const assert = require('node:assert');

test('создание книги', () => {
    const book = new Book('1984', 'джордж оруэлл');

    assert.strictEqual(book.title, '1984');
    assert.strictEqual(book.author, 'джордж оруэлл');
});

test('получение информации о книге', () => {
    const book = new Book('1984', 'джордж оруэлл');

    assert.strictEqual(book.getInfo(), 'название: 1984, автор: джордж оруэлл');
});

test('изменение названия книги', () => {
    const book = new Book('1984', 'джордж оруэлл');

    book.changeTitle('скотный двор');

    assert.strictEqual(book.title, 'скотный двор');
});

test('создание электронной книги', () => {
    const ebook = new EBook('1984', 'джордж оруэлл', 'pdf');

    assert.strictEqual(ebook.title, '1984');
    assert.strictEqual(ebook.author, 'джордж оруэлл');
    assert.strictEqual(ebook.format, 'pdf');
});

test('проверка наследования класса Book', () => {
    const ebook = new EBook('1984', 'джордж оруэлл', 'pdf');

    assert.ok(ebook instanceof Book);
});

test('получение имени файла', () => {
    const ebook = new EBook('1984', 'джордж оруэлл', 'pdf');

    assert.strictEqual(ebook.getFileName(), '1984.pdf');
});
