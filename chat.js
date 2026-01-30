const chatId = "global";

function send() {
  db.collection("chats").add({
    text: msg.value,
    user: auth.currentUser.email,
    time: Date.now()
  });
  msg.value = "";
}

db.collection("chats")
  .orderBy("time")
  .onSnapshot(snap => {
    messages.innerHTML = "";
    snap.forEach(doc => {
      messages.innerHTML += `<p>${doc.data().user}: ${doc.data().text}</p>`;
    });
  });const chatId = "global";

function send() {
  db.collection("chats").add({
    text: msg.value,
    user: auth.currentUser.email,
    time: Date.now()
  });
  msg.value = "";
}

db.collection("chats")
  .orderBy("time")
  .onSnapshot(snap => {
    messages.innerHTML = "";
    snap.forEach(doc => {
      messages.innerHTML += `<p>${doc.data().user}: ${doc.data().text}</p>`;
    });
  });