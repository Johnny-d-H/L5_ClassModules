import { Student } from './Student.js';

export class GraduatedStudent extends Student {
    #isAlcoholic;

    constructor(name, curs, sex, alco) {
        super(name, curs, sex);
        this.#isAlcoholic = alco;
    }

    get isAlco(){return this.#isAlcoholic;}
    set isAlco(alco){this.#isAlcoholic = alco;}

    show() {super.show();console.log("Наличие алкоголизма: " + this.#isAlcoholic);}
    delete() {super.delete(); this.#isAlcoholic = null;}
    clone(){return new GraduatedStudent(this.name, this.curs, this.sex, this.isAlcoholic);}
}

