let container = document.getElementById("container");

fetch("https://api.islamicdesk.com/api/seerathon/corpus/shamail")
    .then((res) => res.json())
    .then((data) => {

        console.log("Data from API =>", data);
        console.log("Shamail =>", data?.data?.items);

        container.innerHTML = "";

        data?.data?.items.forEach((shamail) => {

            let card = `<div>
                <h4>${shamail.ur.title}</h4>
                <p>${shamail.ur.hadeesTarjama}</p>
            </div>`;

            container.innerHTML += card;

        });

    })
    .catch((error) => {
        console.log("Error:", error);
    });
