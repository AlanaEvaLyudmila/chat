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
        const author = document.createElement("strong");
        author.textContent = message.username;

        const text = document.createElement("p");

        text.textContent = message.text;

        const time = document.createElement("small");

        time.textContent = new Date(message.createAt).toLocaleString("ru-RU");

        const line = document.createElement("hr");
        
        card.append(author, text, time, line);

        messageList.append(card);
    });
}

setInterval(getMessages, 3000);
