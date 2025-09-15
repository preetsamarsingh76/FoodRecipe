function searchrecipes(){
    const searchinput= document.getElementById('searchinput').value;
    const recipesdiv=document.getElementById('recipes');
    const notfounddiv=document.getElementById('notfound');
    
  
    recipesdiv.innerHTML='';
    notfounddiv.style.display='none';

   if(searchinput.trim()===''){
      notfounddiv.innerHTML='Please enter a recipe name to search!';
      notfounddiv.style.display='block';
      return;
   }

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchinput}`)
    .then(response=> response.json())
    .then(data=>{
         if(!data.meals){
            notfounddiv.innerHTML='Recipe not found,please try another search !'
            notfounddiv.style.display='block';
         }
         else{
            data.meals.forEach(meal => {
               const card= document.createElement('div');
               card.classList.add('recipe-card');

               card.innerHTML=`
               <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
               <h3>${meal.strMeal}</h3>
               <p>${meal.strCategory}</p>
              
               <button onclick="viewrecipe('${meal.idMeal}')">
               view recipe</button>
               `;
                recipesdiv.appendChild(card);
            });
         }
    })

}
function viewrecipe(mealid) {
   
    const popupcard=document.getElementById('popupcard');
    const recipetitle=document.getElementById('recipetitle');
    const recipedetails=document.getElementById('recipedetails');
    
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`)
        .then(response => response.json())
        .then(data => {
         const meal = data.meals[0];
         recipetitle.innerText=meal.strMeal;
         recipedetails.innerText=meal.strInstructions;
         popupcard.style.display='block';
          })
}
function closerecipe(){
   document.getElementById('popupcard').style.display
   ='none';
}