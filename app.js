let recipesSection = document.querySelector(".recipes");
function fetchRecipes(url) {
    recipesSection.innerHTML = "";
    let request = new XMLHttpRequest();
    request.open("GET", url, true);

    request.onload = () => {
        if (request.readyState == 4 && request.status == 200) {
            let data = JSON.parse(request.response);
            let recipes = data.recipes;
            recipes.forEach(recipe => {
                recipesSection.innerHTML += `
            <div class="recipe">
                <img src="${recipe.image}" alt="${recipe.name}">
                <div class="recipe-info">
                <h4>${recipe.name}</h4>
                <p class="ing"><span>Ingredients:</span> ${recipe.ingredients}</p>
                <p class="see">See Recipe ></p>
                </div> 

            </div>
            <hr>
            `;

            })

        }
        
    }
    request.send();
}

fetchRecipes('https://dummyjson.com/recipes');
let searchInput = document.querySelector("input");
searchInput.addEventListener("input", () => {
    let v = searchInput.value;
    let newLink = `https://dummyjson.com/recipes/search?q=${v}`;
    fetchRecipes(newLink);
});








// let recipesSection = document.querySelector(".recipes");
// let request = new XMLHttpRequest();
// request.open("GET", 'https://dummyjson.com/recipes', true);
// request.onload = () => {
//     if (request.readyState == 4 && request.status == 200) {
//         let data = JSON.parse(request.response);
//         let recipes = data.recipes;

//         recipes.forEach(recipe => {
//             recipesSection.innerHTML += `
//             <div class="recipe">
//                 <img src="${recipe.image}" alt="${recipe.name}">
//                 <div class="recipe-info">
//                 <h4>${recipe.name}</h4>
//                 <p class="ing"><span>Ingredients:</span> ${recipe.ingredients}</p>
//                 <p class="see">See Recipe ></p>
//                 </div>

//             </div>
//             <hr>
//             `;

//         })
//         console.log(data);
//     }

// }
// request.send();




