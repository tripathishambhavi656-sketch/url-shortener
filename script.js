async function shortenURL() {

    const url = document.getElementById("urlInput").value;

    if(url === ""){
        alert("Please enter a URL");
        return;
    }

    try {

        const response = await fetch(
            `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`
        );

        const shortURL = await response.text();

        document.getElementById("shortUrl").value = shortURL;

        document.getElementById("result").style.display = "flex";

    }
    catch(error){
        alert("Something went wrong!");
        console.log(error);
    }
}

function copyURL(){

    const shortUrlInput =
        document.getElementById("shortUrl");

    shortUrlInput.select();
    shortUrlInput.setSelectionRange(0,99999);

    navigator.clipboard.writeText(
        shortUrlInput.value
    );

    alert("URL Copied!");
}