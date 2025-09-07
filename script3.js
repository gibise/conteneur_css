console.log("bienvenue ");

const burgers =[
       "Le signature",
       "Le double",
       "Le triple",
       "Le bacon",
       "Le poulet",
       "Le croustillant",
       "L'océan",]
      
       

       

       
       
    //   burgers.unshift("Le special");
    //   console.table(burgers);
    //   burgers.shift();
    //   console.table(burgers);

    // burgers.push("Le special");
    // console.table(burgers)

    // burgers.pop();
    // console.table(burgers)

    // burgers.pop();
    //  console.table(burgers)
    //  burgers.slice(2,4);
    //  console.table(burgers)

//    if (burgers.includes("Le croustillant")){
//     console.log("Le croustillant est disponible");
//    }else{
//     console.log("Le croustillant n'est pas disponible");
//    }

const burgersDetails = [
    ["Le signature", "12", false, "boeuf"],
    ["Le double", "15", true, "boeuf"],
    ["Le triple", "18", true, "boeuf"],
    ["Le bacon", "20", true, "boeuf"],
    ["Le poulet", "15", false, "poulet"],
    ["Le croustillant", "18", true, "poisson"],
    ["L'océan", "20", true, "boeuf"],
    ["le special", "25", true, "boeuf"],
    ] 

    console.table(burgersDetails);
    
    // for(let i = 0; i < burgersDetails.length; i++){
    //     const burger = burgersDetails[i];
    //     console.log(`${burger[0]} est ${burger[1]}€ et il est ${burger[2] ? "epicé" : "doux"} composant principal ${burger[3]}`);
    // }

    const reduction = 2.5;
    const burgerHappyhour = burgersDetails.map(( burger) =>{
        return [burger[0], burger[1] - reduction, burger[2], burger[3]  + " et frites"];
    });

    for(let i = 0; i < burgerHappyhour.length; i++){
        const burger = burgerHappyhour[i];
        console.log(`${burger[0]} est ${burger[1]}€ et il est ${burger[2] ? "epicé" : "doux"} composant principal ${burger[3]}`);
    }