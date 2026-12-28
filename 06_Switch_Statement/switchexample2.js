function nehal(){
 let env = "Prod";

 switch (env) {
        case "QA":
        console.log("QA Enviroment");
        break;

        case "stage":
        console.log("stage environement");
        break;

        case "dev": 
        console.log("dev environment");
        break;

        case "Prod":
        console.log("Prod enviroment");
        break;

        case "UAT":
        console.log("UAT environment ");
        break;

        default:
            console.log("Invalid environment");
 }
 }
nehal();