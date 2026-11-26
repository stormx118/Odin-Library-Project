const myLibrary = [];
function Book(title,author,pages,read) {
  if(!new.target){
    throw new Error("You must use the 'new' operator to call the constructor");
  }
  this.title=title;
  this.author=author;
  this.pages=pages;
  this.read=read;
  this.id=crypto.randomUUID();
}
function addBookToLibrary(title,author,pages,read) {
  let book=new Book(title,author,pages,read);
  myLibrary.push(book);
}

const bookContainer=document.querySelector(".book-container");

function displayBooks(){
        bookContainer.innerHTML='';
        myLibrary.forEach((item)=>{
        const bookCard=document.createElement("div");
        const cardBtn=document.createElement("button");
        const readBtn=document.createElement("button");
        bookCard.classList.add("card");
        cardBtn.classList.add("card-button");
        readBtn.classList.add("status-button");
        bookCard.setAttribute("data-id",item.id);
        bookCard.innerHTML=`
        <h2>${item.title}</h2>
        <p>${item.author}</p>
        <p>${item.pages}</p>
        <p>${item.read}</p>`
        cardBtn.innerText="Remove";
        readBtn.innerText="Read status"
        bookCard.appendChild(cardBtn);
        bookCard.appendChild(readBtn);
        bookContainer.appendChild(bookCard);
        });
}
const showButton = document.getElementById("addBook");
const formDialog=document.getElementById("formDialog");
const dialogForm=document.getElementById("myForm");
const cancelBtn=document.querySelector("#cancelBtn");

showButton.addEventListener("click",()=>{
formDialog.showModal();
});
cancelBtn.addEventListener("click",()=>{
  formDialog.close();
})
const addBookBtn=formDialog.querySelector("#submitBtn");
addBookBtn.addEventListener("click",(e)=>{
e.preventDefault();
const data = Object.fromEntries(new FormData(dialogForm));
formDialog.close();
addBookToLibrary(data.title,data.author,data.pages,data.status);
displayBooks();
console.log(myLibrary);
})

bookContainer.addEventListener("click",(e)=>{
  const bookElement = e.target.parentElement;
  if (e.target.classList.contains("card-button")) {
        const bookId = bookElement.dataset.id;
        const bookIndex = myLibrary.findIndex(book => book.id === bookId);
        myLibrary.splice(bookIndex, 1); 
        displayBooks();
    }
  else if(e.target.classList.contains("status-button")){
        const bookId = bookElement.dataset.id;
        const bookIndex = myLibrary.findIndex(book => book.id === bookId);
        myLibrary[bookIndex].toggle();
        displayBooks();
  }
})
Book.prototype.toggle=function(){
  this.read=this.read==='Read'?"Not read":"Read";
}
