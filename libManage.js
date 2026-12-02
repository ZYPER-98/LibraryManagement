let searchResultsEl = document.getElementById("searchResults");
let searchInputEl = document.getElementById("searchInput");
let loadingEl = document.getElementById("loadingText");

function createSearchResultsItem(result) {
    let {
        imageLink,
        author
    } = result;

    let resultItemEl = document.createElement("div");
    resultItemEl.classList.add(
        "w-[50%]",
        "sm:w-[30%]",
        "lg:w-[25%]",
        "text-center",
        "mb-[12px]"
    );

    let imgEl = document.createElement("img");
    imgEl.src = imageLink;
    imgEl.classList.add(
        "w-[150px]",
        "h-[220px]",
        "mb-[10px]",
        "rounded",
        "shadow-md"
    );
    resultItemEl.appendChild(imgEl);

    let authorEl = document.createElement("p");
    authorEl.textContent = author;
    authorEl.classList.add("text-[#323f4b]", "text-[16px]");
    resultItemEl.appendChild(authorEl);

    searchResultsEl.appendChild(resultItemEl);
}

function displayResults(searchResults) {
    loadingEl.classList.add("hidden");
    searchResultsEl.classList.remove("hidden");

    if (searchResults.length === 0) {
        let noResultsEl = document.createElement("p");
        noResultsEl.classList.add(
            "text-center",
            "text-[#323f4b]",
            "font-roboto",
            "text-[30px]",
            "m-[20px]"
        );
        noResultsEl.textContent = "No results found";
        searchResultsEl.appendChild(noResultsEl);
    } else {
        let resultsRowEl = document.createElement("div");
        resultsRowEl.classList.add("flex", "flex-wrap");
        searchResultsEl.appendChild(resultsRowEl);

        let resultsHeadingEl = document.createElement("h1");
        resultsHeadingEl.classList.add(
            "w-full",
            "text-[#323f4b]",
            "font-roboto",
            "text-[32px]",
            "font-medium",
            "mb-[20px]",
            "mt-[20px]"
        );
        resultsHeadingEl.textContent = "Popular Books";
        resultsRowEl.appendChild(resultsHeadingEl);

        for (let result of searchResults) {
            let resultItemEl = createSearchResultsItem(result);
            resultsRowEl.appendChild(resultItemEl);
        }
    }
}

function searchBook() {
    let searchInput = searchInputEl.value;

    if (searchInput !== "") {
        loadingEl.classList.remove("hidden");
        searchResultsEl.classList.add("hidden");

        searchResultsEl.textContent = "";

        let url = "https://apis.ccbp.in/book-store?title=" + searchInput;
        let options = {
            method: "GET"
        };

        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                let {
                    search_results
                } = jsonData;
                displayResults(search_results);
            });
    }
}

searchInputEl.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchBook();
    }
});