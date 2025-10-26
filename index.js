var bookmarkName = document.getElementById("bookmarkName");
var siteUrl = document.getElementById("siteUrl");
var tableBody = document.getElementById("tableBody");
var mybtn = document.getElementById("mybtn");
var validationModal = document.getElementById("validationModal");
var closeBtn = document.querySelector(".close-btn");

var bookList = [];
if (localStorage.getItem("myBook")) {
  bookList = JSON.parse(localStorage.getItem("myBook"));
  display();
}

function addBook() {
  if (validateName() == true && validateURL() === true) {
    // normalize values (trim and ensure protocol for siteUrl)
    var nameVal = bookmarkName.value.trim();
    var urlVal = siteUrl.value.trim();
    if (!/^https?:\/\//i.test(urlVal)) {
      urlVal = "https://" + urlVal; // default to https when protocol missing
    }
    var book = {
      bookmarkName: nameVal,
      siteUrl: urlVal,
    };
    bookList.push(book);
    localStorage.setItem("myBook", JSON.stringify(bookList));
    display();
    resetAll();
    validationModal.classList.add("d-none");
  } else {
    validationModal.classList.remove("d-none");
  }
}

function resetAll() {
  bookmarkName.value = "";
  siteUrl.value = "";
  bookmarkName.classList.remove("is-valid", "is-invalid");
  siteUrl.classList.remove("is-valid", "is-invalid");
}

function display() {
  var bookItems = ``;
  for (i = 0; i < bookList.length; i++) {
    bookItems += `
            <tr>
                <td>${i + 1}</td>
                <td>${bookList[i].bookmarkName}</td>
                <td>
                    <a href="${
                      bookList[i].siteUrl
                    }" target="_blank" rel="noopener noreferrer" class="bg-success border-0 py-2 px-3 text-white rounded-2 text-decoration-none">
                        <i class="fas fa-eye"></i> Visit
                    </a>
                </td>
                <td><button onclick="Delete(${i})" class="bg-danger border-0  py-2 px-4 text-white rounded-2"><i class="fas fa-trash-alt"></i> Delete</button></td>
            </tr>
        `;
  }
  tableBody.innerHTML = bookItems;
}
closeBtn.addEventListener("click", function () {
  validationModal.classList.add("d-none");
});
window.addEventListener("click", function (e) {
  if (e.target === validationModal) {
    validationModal.classList.add("d-none");
  }
});

function Delete(deletedIndex) {
  bookList.splice(deletedIndex, 1);
  localStorage.setItem("myBook", JSON.stringify(bookList));
  display();
}

mybtn.addEventListener("click", addBook);

//validation
bookmarkName.addEventListener("input", validateName);
siteUrl.addEventListener("input", validateURL);

function validateName() {
  var text = bookmarkName.value;
  var regex = /^[\p{L}\d\s]{3,30}$/u;
  if (regex.test(text)) {
    bookmarkName.classList.remove("is-invalid");
    bookmarkName.classList.add("is-valid");
    return true;
  } else {
    bookmarkName.classList.remove("is-valid");
    bookmarkName.classList.add("is-invalid");
    return false;
  }
}

function validateURL() {
  var url = siteUrl.value;
  var urlRegex = /^(https?:\/\/)?([\w-]+\.)+([a-z]{2,})(\/[\w .\-#?&=]*)*\/?$/i;
  if (urlRegex.test(url)) {
    siteUrl.classList.remove("is-invalid");
    siteUrl.classList.add("is-valid");
    return true;
  } else {
    siteUrl.classList.remove("is-valid");
    siteUrl.classList.add("is-invalid");
    return false;
  }
}