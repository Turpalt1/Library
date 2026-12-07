const library = [];
const domLibrary = document.querySelector(".cards");
const form = document.querySelector(".form");

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

function Book(title, author, description, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.description = description || "no description";
  this.pages = pages;
  this.read = read;
}
Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

function renderLibrary() {
  domLibrary.textContent = "";
  library.forEach((book) => {
    const card = createEl("div", "card");
    card.dataset.id = book.id;
    const cardTitle = createEl("h3", "card-title", book.title);
    const cardAuthor = createEl("h4", "card-author", book.author);
    const cardPages = createEl("p", "card-pages", book.pages + " pages");
    const cardDescription = createEl("p", "card-description", book.description);
    const cardBtns = createEl("div", "card__btns");
    const btnDelete = createEl("button", "card-delete", "Delete");
    const btnRead = createEl(
      "button",
      book.read ? "card-read" : "card-read card-notread",
      book.read ? "Read" : "Not Read",
    );
    cardBtns.append(btnDelete, btnRead);
    card.append(cardTitle, cardAuthor, cardPages, cardDescription, cardBtns);
    domLibrary.appendChild(card);
  });
}

function addBookToLibrary(title, author, description, pages, isRead) {
  const book = new Book(title, author, description, pages, isRead);
  library.push(book);
}
function removeBookLibrary(id) {
  const index = library.findIndex((item) => item.id === id);
  if (index > -1) {
    library.splice(index, 1);
  }
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const data = {
    title: formData.get("title"),
    author: formData.get("author"),
    description: formData.get("description"),
    pages: Number(formData.get("pages")),
    isRead: Boolean(formData.get("read")),
  };

  addBookToLibrary(
    data.title,
    data.author,
    data.description,
    data.pages,
    data.isRead,
  );
  renderLibrary();
  form.reset();
});
domLibrary.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  if (e.target.closest(".card-delete")) {
    const id = card.dataset.id;
    removeBookLibrary(id);
    renderLibrary();
  }
  if (e.target.closest(".card-read")) {
    const book = library.find((item) => item.id === card.dataset.id);
    book.toggleRead();
    renderLibrary();
  }
});
