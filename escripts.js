class HolaMundo extends HTMLElement{
    constructor(){
        super();

        this.innerText = "Hola Mundo!"
    }
}

customElements.define("hola-mundo", HolaMundo);


class CantidadStock extends HTMLElement{
    static get observedAttributes(){
        return ['stock'];
    }
    constructor(){
        super();
        this.innerHTML = "<div> Stock: <span  id='valor'>0</span><div>";
    }

        attibuteChangedCallback(name,oldValue, newValue){
            if(name === 'stock'){
                this.querySelector('#valor').innerText = newValue
            }
        }
    }


customElements.define('Cantidad-stock', CantidadStock)