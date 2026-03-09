class CalcController{

     constructor(){

         this._displayCalcEl = document.querySelector("#display");
         this._dateEl = document.querySelector("#data");
         this._timeEl = document.querySelector("#hora");

         this._locale = 'pt-BR'
         this.initButtonEvents();
         //this._displayCalc = '0';//This referencia atributos e metódos
         //this._currentDate; // _ define atributo privado
         this.initialize();

     }

     initialize(){

//        this._displayCalcEl.innerHTML = "" //Propriedade para coloca informação dentro no formato HTML
//         this._dateEl.innerHTML = ""
//          this._timeEl.innerHTML = "" //Altera o HTML via JavaScript
         
      this.setDisplayDateTime();

      setInterval(()=>{

            this.setDisplayDateTime();

         }, 1000 ); //Função executada em um intervalo de tempo em ms
         
         /*setTimeout(()=>{

            clearInterval(interval);

         }, 10000);*/ //Caso queira parar um interval depois de um tempo
     }

     addEventListenerAll(element, events, fn){

        events.split(' ').forEach(event => {
          element.addEventListener(event, fn, false);
        })

     }

     initButtonEvents(){

       let buttons = document.querySelectorAll("#buttons > g, #parts > g");//Traz todos os elementos que casam com o conceito
       
       buttons.forEach((btn, index) =>{
         this.addEventListenerAll(btn, 'click drag', e =>{
             console.log(btn.className.baseVal.replace("btn-", ""));
         });
         this.addEventListenerAll(btn, "mouseover mouseup mousedown", e =>{
            btn.style.cursor = "pointer"
         })
       })//Clickar em qualquer um dos botões

     }

     setDisplayDateTime(){

      this.displayDate = this.currentDate.toLocaleDateString(this._locale,{
         day:"2-digit",
         month: "long",
         year: "numeric"
      });
      this.displayTime = this.currentDate.toLocaleTimeString(this._locale);

     };

     get displayTime(){

        return this._timeEl.innerHTML;

     }

     set displayTime(value){

          return this._timeEl.innerHTML = value;

     }

     get displayDate(){

        return this._dateEl.innerHTML;

     }

     set displayDate(value){

        return this._dateEl.innerHTML = value;

     }

    
     get displayCalc(){ //Get serve para regras quando alguem chamar

        return this._displayCalcEl.innerHTML;

     }

     set displayCalc(valor){ // Set serve para atribuir valor

         this._displayCalcEl.innerHTML = valor;

     }

     get currentDate(){

        return new Date();

     }

     set currentDate(valor){

        this.currentDate = valor

     }

}