export class Student {
    #name;
    #curs;
    #sex;
    get name(){return this.#name;}
    get curs(){return this.#curs;}
    get sex(){return this.#sex;}
    set name(value){this.#name = value;}
    set curs(value){this.#curs = value;}
    set sex(value){this.#sex = value;}
    constructor(name,curs,sex) {
        this.#name=name;
        this.#curs=curs;
        this.#sex=sex;
    }
    show(){console.log("Имя: "+this.#name+" Курс: "+this.#curs+" Пол:"+this.#sex);}
    delete(){
        this.#name = null;
        this.#curs = null;
        this.#sex = null;}
    copy(){return this;}
    #peresdacha(){this.curs-=1;}
    clone(){return new Student(this.name, this.curs, this.sex);}
}
