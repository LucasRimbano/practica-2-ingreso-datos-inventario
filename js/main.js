class Comida{

    static id = 0 ;
    constructor (plato , precio ,adheresos) {
        this.id = ++Comida.id;
        this.plato = plato;
        this.precio = precio;
        this.adheresos = adheresos;
       
    }

    mostrarPlato() {
    return `🧾 N° ${this.id}
    🍽️ Comida: ${this.plato}
    💲 Precio: $${this.precio}
    ➕ Adhereso: ${this.adheresos}`;
    }

}


let catalogo = [] ; 

alert("Estamos creando un catalogo para su parrilla:");
 
function CargaCatalogo(){

   let cargaPlato = prompt("Ingrese el plato?");

   let cargaPrecio = parseInt(prompt("Ingrese el precio x plato"));


   let cargaAdheresos = prompt("Ingrese adhereso:");
    

   let NuevaComida = new Comida(cargaPlato,cargaPrecio,cargaAdheresos);

   catalogo.push(NuevaComida);

   alert("Plato agregado al catalogo parrillero:\n" + NuevaComida.mostrarPlato());


}


function MostrarCatalogo() {

  if (catalogo.length === 0) {
    console.log("El catálogo está vacío");
    return;
  }
  
    let listado = "📋 CATÁLOGO:\n\n";
    catalogo.forEach(comida => {
    listado += comida.mostrarPlato() + "\n";
    });
  alert(listado);
  console.log(listado);
}









function Menu(){
     let opcion = prompt("1. Para mostrar catalogo 2. Agregar comida 3.Salir");
     
     while(opcion !== "3"){
        switch(opcion){
        case "1" :
            MostrarCatalogo();
            break;
        case "2":
            CargaCatalogo();    
            break;
        
        case "3":
            alert("Saliendo del sistema...");
            break;    
        default:
            alert("opcion incorrecta");
        
     }

       opcion = prompt("1. Para mostrar catalogo 2. Agregar comida 3.Salir");
    }  

}

Menu();


