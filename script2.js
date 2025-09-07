console.log("bienvenue ");

const burgers =[
       "Le signature",
       "Le double",
       "Le triple",
       "Le bacon",
       "Le poulet",
       "Le croustillant",
       "L'océan",
        "le special"]
       console.log(typeof burgers);
       console.log(burgers);

       console.log(burgers.length);

       console.table(burgers);
       console.log(burgers[5]);

       for(let i = 0; i < burgers.length; i++){
          
           //console.log("Mon burger n°" ,  i+1 , " est " + burgers[i]);
           console.log(`Mon burger n° ${i+1}    est  ${burgers[i]}`);
       }
