const usernameInput = document.querySelector('#username');
const textInput = document.querySelector('#text');

const messageForm = document.querySelector('#messageForm');
const messageList = document.querySelector('#messages');

const statusMessage = document.querySelector('#status');

const url = "https://6b2b7cfca06f6c5a277f034a.mockapi.io/api/v1/messages";


async function getMessages() {
    const response = await fetch(url, {
        method: "GET"
    });
    const data = await response.json();

    renderMessages(data);
}

getMessages();

async function editMessage(message) {
    const newText = prompt("Измените сообщение", message.text);

    const response = await fetch(`${url}/${message.id}`,{
        method: "PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            username: message.username,
            text:newText,
            createAt: new Date().toISOString()
        })
    })

    if(response.ok){
        getMessages()
    }
}

// const message = {
//     username: "Алана",
//     text: "Всем привет!",
//     createAt: new Date().toISOString()
// };

async function sendMessage(message) {
    const response = await fetch(url, {
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify(message)

    })

    const data = await response.json();

    console.log(data);
}

messageForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    
    const username = usernameInput.value;
    const text = textInput.value;

    const message = {
        username: username,
        text: text,
        createAt: new Date().toISOString()
    };
    await sendMessage(message);

    textInput.value = "";
    statusMessage.textContent = "";
    getMessages();
});

function renderMessages(messages){
    messageList.innerHTML = "";

    messages.forEach(message => {
        const card = document.createElement("div");

        const deleteButton = document.createElement("button")

        deleteButton.textContent = "Удалить";

        deleteButton.addEventListener("click",()=>{
            deleteMessage(message.id);
        })

        const editButton = document.createElement("button");

        editButton.textContent = "Редактировать";
        editButton.addEventListener("click", function(){
            editMessage(message);
        });
        const author = document.createElement("strong");
        author.textContent = message.username;

        const text = document.createElement("p");

        text.textContent = message.text;

        const time = document.createElement("small");

        time.textContent = new Date(message.createAt).toLocaleString("ru-RU");

        const line = document.createElement("hr");
        
        card.append(author, text, time);
        
        if(message.username === usernameInput.value){
            card.append(editButton, deleteButton);
        }
        card.append(line)
        
        messageList.append(card);
    });
}

async function deleteMessage(id) {
    const response = await fetch(`${url}/${id}`,{
        method:"DELETE"
    });
    if(response.ok){
        getMessages();
    }
    
}

setInterval(getMessages, 3000);
