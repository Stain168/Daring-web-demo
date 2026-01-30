function saveProfile() {
  const user = auth.currentUser;
  const file = photo.files[0];
  
  const ref = storage.ref("photos/" + user.uid);
  ref.put(file).then(() => {
    ref.getDownloadURL().then(url => {
      db.collection("users").doc(user.uid).set({
        name: name.value,
        bio: bio.value,
        photo: url
      });
    });
  });
}

function loadProfiles() {
  db.collection("users").onSnapshot(snapshot => {
    profiles.innerHTML = "";
    snapshot.forEach(doc => {
      const data = doc.data();
      const card = `
        <div class="card">
          <img src="${data.photo}">
          <h3>${data.name}</h3>
          <p>${data.bio}</p>
          <button onclick="likeUser('${doc.id}')">❤️ Like</button>
        </div>
      `;
      profiles.innerHTML += card;
    });
  });
}

function likeUser(id) {
  const me = auth.currentUser.uid;
  db.collection("likes").add({ from: me, to: id });
  alert("Liked! If they like back → match 💘");
}