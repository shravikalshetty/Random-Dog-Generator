const URL = "https://dog.ceo/api/breeds/image/random";

const getImage = async () => {
    console.log("getting data....");

    try {
        let response = await fetch(URL);

        if (!response.ok) {
            throw new Error("Failed to fetch image");
        }

        let data = await response.json();

        document.querySelector("#dog").src = data.message;
    }
    catch (error) {
        console.log(error);
    }
};

let dogGen = document.querySelector("#btn");
dogGen.addEventListener("click", getImage);

getImage();