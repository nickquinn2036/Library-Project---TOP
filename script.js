const myLibrary = []

function Book(title, year, author, pages, read, id){
    this.title = title;
    this.year = year;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

Book.prototype.toggleRead = function (){
    this.read = !this.read;
}

function addBookToLibrary(title, year, author, pages, read){
    const newBook = new Book(title, year, author, pages, read);
    myLibrary.push(newBook);
}

addBookToLibrary("Alan Wake", 2010, "Rick Burroughs", 320, true);
addBookToLibrary("The Red Fairy Book", 1890, "Andrew Lang", 367, true);

console.log(myLibrary);

function displayBooks(){
    const container = document.querySelector("#library-container");
    container.textContent = "";

    myLibrary.forEach((book) =>{
    
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.dataset.id = book.id;
    
    const title = document.createElement("h3");
    title.textContent = book.title;

    const year = document.createElement("p");
    year.textContent = `Year: ${book.year}`;

    const author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;

    const pages = document.createElement("p");
    pages.textContent = `Pages: ${book.pages}`;

    const status = document.createElement("p");
    status.textContent = `Status: ${book.read ? "Read" : "Not Read Yet"}`;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Read";
    toggleBtn.classList.add("toggle-btn");
    toggleBtn.addEventListener("click", () =>{
        book.toggleRead();
        displayBooks();
    });

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");
    removeBtn.addEventListener("click", () => {
        const index = myLibrary.findIndex((item) => item.id === card.dataset.id);
        if (index !== -1){
            myLibrary.splice(index, 1);
            displayBooks();
        }
    })

    const isRickroll =
    book.title.trim().toLowerCase() === "never gonna give you up" &&
    String(book.year).trim() === "1987" &&
    book.author.trim().toLowerCase() === "rick astley" &&
    String(book.pages).trim() === "333";

    card.append(title, year, author, pages, status);

        if (isRickroll){
        const easterEggLink = document.createElement("a");
        easterEggLink.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        easterEggLink.textContent = "Listen on Youtube";
        easterEggLink.target = "_blank";
        easterEggLink.rel = "noopener noreferrer";
        card.appendChild(easterEggLink);
    }

    card.append(toggleBtn, removeBtn);

    container.appendChild(card);
    });
}

displayBooks();

const newBookBtn = document.querySelector("#new-book-btn");
const dialog = document.querySelector("#book-dialog");
const cancelBtn = document.querySelector("#cancel-btn");
const bookForm = document.querySelector("#book-form");

newBookBtn.addEventListener("click", () => {
    dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
    dialog.close();
});

bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.querySelector("#title").value;
    const yearValue = document.querySelector("#year").value
    const isBCE = document.querySelector("#bce").checked;
    const year = isBCE ? `${yearValue} BC` : yearValue;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, year, author, pages, read);
    displayBooks();

    bookForm.reset();
    dialog.close();
});
