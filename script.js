// 1. FILTER FUNCTION
function filterSelection(c) {
    const columns = document.getElementsByClassName("column");
    
    for (let i = 0; i < columns.length; i++) {
        if (c === "all" || columns[i].classList.contains(c)) {
            columns[i].style.display = "block";
        } else {
            columns[i].style.display = "none";
        }
    }

    // Update button active state
    const btns = document.getElementsByClassName("btn");
    for (let btn of btns) {
        btn.classList.remove("active");
        if (btn.innerText.toLowerCase() === c.toLowerCase()) {
            btn.classList.add("active");
        }
    }
}

// 2. DELETE IMAGE
function deleteImage(element) {
    if (confirm("Delete this image?")) {
        element.parentElement.remove();
    }
}

// 3. CREATE FOLDER (NEW BUTTON)
function createNewFolder() {
    const input = document.getElementById('folderName');
    const folderName = input.value.trim();

    if (folderName === "") return;

    const container = document.getElementById('filterContainer');
    const newBtn = document.createElement('button');
    newBtn.className = 'btn';
    newBtn.innerText = folderName.toUpperCase();
    newBtn.onclick = function() { filterSelection(folderName.toLowerCase()); };
    
    container.appendChild(newBtn);
    input.value = "";
}

// 4. LIGHTBOX
function openLightbox(src) {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("full-img").src = src;
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}