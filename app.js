
// Firebase Configuration & Initialization
const firebaseConfig = {
  apiKey: "AIzaSyBQHdHd2oGYs3cBqZTwWtcTcdqtVztMaiY",
  authDomain: "todo-mern-e45ae.firebaseapp.com",
  projectId: "todo-mern-e45ae",
  storageBucket: "todo-mern-e45ae.firebasestorage.app",
  messagingSenderId: "1068167420407",
  appId: "1:1068167420407:web:c96e0adf050ec1898ff6f2",
  measurementId: "G-1NP9QDL9KD"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var database = firebase.database();




var userInput = document.getElementById("todoInput");


// Add New Todo
function addTodo() {
  // check Empty input 
  if (userInput.value === "") {
    alert("Empty Input");
    return;
  }

  var userobj_li = {
    list_obj: userInput.value
  };

  // generate Unique random ID
  var rand_id = Math.round(Math.random() * 514514515);

  // save data in Firebase database
  firebase.database().ref("lists").child(rand_id).set(userobj_li);

  // clear Input field
  userInput.value = "";
}



// Create Delete Button
function createDeleteButton(liElement) {
  var delBtnElement = document.createElement("button");
  var delBtnText = document.createTextNode("Delete");

  delBtnElement.appendChild(delBtnText);
  delBtnElement.setAttribute("onclick", "deleteSingleItem(this)");

  delBtnElement.style.backgroundColor = "red";

  liElement.appendChild(delBtnElement);
}


// Create Edit Button
function createEditButton(liElement) {
  var editBtnElement = document.createElement("button");
  var editBtnText = document.createTextNode("Edit");

  editBtnElement.appendChild(editBtnText);
  editBtnElement.setAttribute("onclick", "editSingleItem(this)");


  editBtnElement.style.backgroundColor = "green";

  liElement.appendChild(editBtnElement);
}


// Fetch & Display Data from Firebase
function getDataFromDatabase() {
  firebase
    .database()
    .ref("lists")
    .on("child_added", function (data) {
      console.log("Loaded todo:", data.val().list_obj);

      // create DOM elements
      var todoList = document.getElementById("list");
      var liElement = document.createElement("li");
      var liText = document.createTextNode(data.val().list_obj);
      liElement.appendChild(liText);

      // Firebase key (ID) ko element mein save karo
      //save firebase key (ID) in elements
      liElement.setAttribute("data-id", data.key);

      // Delete aur Edit buttons add karo
      createDeleteButton(liElement);
      createEditButton(liElement);

      // List mein append karo
      todoList.appendChild(liElement);
    });
}

// Page load hote hi data fetch karo
getDataFromDatabase();


// Delete All Todos
function deleteAll() {
  var confirmDelete = confirm("Delete all todos?");

  if (confirmDelete) {
    // Firebase se saare todos delete karo
    firebase.database().ref("lists").remove();

    // UI se bhi clear karo
    var list = document.getElementById("list");
    list.innerHTML = "";
  }
}


// Delete Single Todo
function deleteSingleItem(btn) {
  // User se confirm karo
  var single_del_pop = confirm("Sure you want to delete this todo?");

  if (single_del_pop) {
    // Todo ID nikalo data-id attribute se
    var todoId = btn.parentNode.getAttribute("data-id");

    console.log("Deleting todo with ID:", todoId);

    // Firebase se delete karo
    firebase.database().ref("lists").child(todoId).remove();

    // UI se bhi remove karo
    btn.parentNode.remove();
  }
}


// Edit Single Todo
function editSingleItem(btn) {
  // User se naya value input lo
  var updatedValue = prompt("Enter updated todo");

  // Validation: empty ya cancel check karo
  if (updatedValue && updatedValue.trim() !== "") {
    // Todo ID nikalo
    var todoId = btn.parentNode.getAttribute("data-id");

    console.log("Editing todo with ID:", todoId);

    // Firebase mein update karo
    firebase.database().ref("lists").child(todoId).set({
      list_obj: updatedValue
    });

    // UI mein bhi text update karo
    btn.parentNode.childNodes[0].data = updatedValue;
  } else {
    alert("Please enter a valid value!");
  }
}