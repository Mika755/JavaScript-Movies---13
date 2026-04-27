document.getElementById("search").addEventListener("click", function(){
    const title = document.getElementById("write").value
    const url = `https://www.omdbapi.com/?s=${title}&apikey=7b34975c`;
    fetch(url)
        .then((response) => response.json())
        .then(data => {
            console.log(data.Search);

            data.Search.forEach(element => {
                console.log(element);

                var divElement = document.createElement("div")
                divElement.id = "filmer"
                document.getElementById("b2").appendChild(divElement)

                var divElement = document.createElement("div")
                divElement.id = "filmer1"
                document.getElementById("b2").appendChild(divElement)

                var img = document.createElement("img");
                img.src = element.Poster;
                document.getElementById("filmer").appendChild(img)

                var pTitle = document.createElement("h3")
                pTitle.innerHTML = element.Title
                document.getElementById("filmer1").appendChild(pTitle)

                var pDato = document.createElement("p")
                pDato.innerHTML = element.Year
                document.getElementById("filmer1").appendChild(pDato)
                
            });

            })
        // .catch(error => {
        //     console.error(error);
        //     alert("could not find");
        //     document.getElementById("error").innerText = "Could not find";
        //     });
        
        })  

