let posts = [];
function savePost() {
let title = document.getElementById("title").value.trim();
let content = document.getElementById("content").value.trim();
let editIndex = document.getElementById("editIndex").value;
if (title === "" || content === "") {
alert("Please fill all fields.");
return;
}
if (editIndex === "") {
posts.push({ title, content });
} else {
posts[editIndex] = { title, content };
}
clearForm();
displayPosts();
}
function displayPosts() {
let blogPosts = document.getElementById("blogPosts");
blogPosts.innerHTML = "";
for (let i = 0; i < posts.length; i++) {
blogPosts.innerHTML += `
<div class="post">
<h3>${posts[i].title}</h3>
<p>${posts[i].content}</p>
<button class="edit-btn" onclick="editPost(${i})">Edit</button>
<button class="delete-btn" onclick="deletePost(${i})">Delete</button>
</div>`;
}
}
function editPost(index) {
document.getElementById("title").value = posts[index].title;
document.getElementById("content").value = posts[index].content;
document.getElementById("editIndex").value = index;
}
function deletePost(index) {
posts.splice(index, 1);
displayPosts();
clearForm();
}
function clearForm() {
document.getElementById("title").value = "";
document.getElementById("content").value = "";
document.getElementById("editIndex").value = "";
}
