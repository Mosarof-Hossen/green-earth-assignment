// all plants

const allPlantTree=()=>{
    const urlLink="https://openapi.programming-hero.com/api/plants";
    fetch(urlLink)
    .then((res)=>res.json())
    .then((data)=>cardBar(data.plants) )
}

// all tree show
const cardBar=(car)=>{
    const cardShow=document.getElementById("card-show")
    car.forEach(element => {
        const cardBarCreate=document.createElement("div")
        
        cardBarCreate.innerHTML=`
        
        
         <div class="bg-white rounded-2xl ">
              <img class="w-full h-[250px] rounded-t-2xl p-1" src="${element.image}" alt="">
              <div class="p-4 space-y-2">
              <h1 class="px-3 text-2xl font-semibold">${element.name}</h1>
              <p class="px-3 line-clamp-5">${element.description}</p>
              <div class="flex justify-between p-3">
                <button class="border-1 border-green-400 text-xl rounded-xl p-2">${element.category}</button>
                <h2>$ ${element.price}</h2>
              </div>
              <button class="rounded-full py-2 w-full bg-green-600 text-xl text-white">Add to cart</button>
              </div>
            </div>
        
        
        `

        cardShow.appendChild(cardBarCreate)
    });
}
allPlantTree()


// "plants": [
// {
// "id": 1,
// "image": "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg",
// "name": "Mango Tree",
// "description": "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.",
// "category": "Fruit Tree",
// "price": 500
// },


const categoresLod=()=>{
    fetch("https://openapi.programming-hero.com/api/categories")
    .then( (res)=> res.json())
    .then((json)=>categoreseLesson(json.categories));
} 

const loadcarde= (id) =>{
    const url=`https://openapi.programming-hero.com/api/category/${id}`
    fetch(url)
    .then(res=>res.json())
    .then(categories=>console.log(categories))
}



categoresLod()

const categoreseLesson=(lessons)=>{
    const categorAp=document.getElementById("categore-bar");
    categorAp.innerHTML="";
    for(const lesson of lessons){
        const btnDiv= document.createElement("div")
        btnDiv.innerHTML=` 

         
        <h1 onclick="loadcarde('${lesson.category_name}')" class="text-base py-2 px-2 rounded-sm hover:bg-green-600 hover:text-white">${lesson.category_name}</h1>
        `;
        categorAp.append(btnDiv)
    }
}



